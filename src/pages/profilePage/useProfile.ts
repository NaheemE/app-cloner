import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useNavigation, useTheme, CommonActions } from '@react-navigation/native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ImageLibraryOptions, launchImageLibrary } from 'react-native-image-picker';
import Config from 'react-native-config';
import EncryptedStorage from 'react-native-encrypted-storage';
import showToast from '@src/utils/showToast';
import { updateUser, deleteUser } from '@src/services/userService';
import { getToken } from '@src/utils/helpers';
import { Routes } from '@src/route';
import { navigationRef } from '@src/navigation/main';
import { NavigationProp } from '@src/types/common';
import { CustomTheme } from '@src/utils/theme';
import { useTranslation } from 'react-i18next';
import { isIOS } from '@src/utils';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID, GOOGLE_IOS_CLIENT_ID } from '@src/data';

const validationSchema = Yup.object({
  fullName: Yup.string().trim().required('Required'),
  email: Yup.string().trim().required('Required'),
  phoneNumber: Yup.string()
    .trim()
    .matches(/^(?:\+91|91)?[6-9]\d{9}$/, 'Invalid phone number'),
});

export const useProfile = () => {
  const [user, setUser] = useState<any>(null);
  const [formError, setFormError] = useState('');
  const [selectedOption, setSelectedOption] = useState('My Profile');
  const navigation = useNavigation<NavigationProp>();
  const { dark } = useTheme() as CustomTheme;
  const { t } = useTranslation();

  async function logout() {
    const isGoogleLogin = await EncryptedStorage.getItem('isGoogleLogin');
    if (isGoogleLogin === 'true') {
      try {
        await GoogleSignin.signOut();
        setUser(null);
        await EncryptedStorage.removeItem('token');
        resetToLogin();
      } catch (error) {
        console.log('google sign out error', error);
      }
    } else {
      try {
        const storedToken = await EncryptedStorage.getItem('token');
        const response = await fetch(`${Config.PUBLIC_API_URL}/api/users/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${storedToken}`,
          },
          credentials: 'include',
        });
      } catch (error) {
        console.error('Logout failed:', error);
      } finally {
        setUser(null);
        await EncryptedStorage.removeItem('token');
        showToast(t('LOG_OUT_MSG'));
        resetToLogin();
      }
    }
  }

  const resetToLogin = () => {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: Routes.Login }],
      }),
    );
  };

  const deleteAccount = async () => {
    try {
      await deleteUser();
      await logout();
      setUser(null);
      EncryptedStorage.removeItem('user_credentials');
      showToast(t('ACC_DLT_MSG'));
      navigation.replace(Routes.GetStarted);
    } catch (error) {
      showToast(t('ACC_DLT_ERR'));
    }
  };

  function handleDelete() {
    Alert.alert(t('WARNING'), t('ACC_DLT_MSG_DESC'), [
      {
        text: t('CANCEL'),
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      { text: t('DELETE'), onPress: () => deleteAccount() },
    ]);
  }

  async function refreshAuthentication() {
    try {
      const response = await fetch(`${Config.PUBLIC_API_URL}/api/users/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          setUser(null);
          await EncryptedStorage.removeItem('token');
          resetToLogin();
        }
        throw new Error(`Failed to refresh authentication: ${response.statusText}`);
      }
      const data = await response.json();
      setUser(data?.user);
    } catch (error) {
      console.error('Failed to refresh authentication:', error);
    }
  }

  const formik = useFormik({
    initialValues: {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phoneNumber: user?.phoneNumber || '',
      country: user?.country || '',
      state: user?.state || '',
      city: user?.city || '',
      avatar: {
        uri: user?.profilePicture?.path || '',
        type: 'image/jpeg',
        name: 'profile_pic.jpg',
      },
    },
    validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    enableReinitialize: true,
    onSubmit: async (values) => {
      setFormError('');
      try {
        if (!formik?.dirty) {
          showToast('No changes found');
          return;
        }

        await updateUser({ ...values });
        showToast(t('PROFILE_UPDATE_MSG'));
        refreshAuthentication();
      } catch (err: any) {
        console.log('Error updating profile', err);
        setFormError(err?.message || 'Something went wrong, Try again');
      }
    },
  });

  const selectImageFromGallery = () => {
    const options: ImageLibraryOptions = {
      mediaType: 'photo',
      quality: 1,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else if (response.assets && response.assets.length > 0) {
        const selectedImage = response.assets[0];
        const fileType = selectedImage?.type;

        if (fileType === 'image/jpeg' || fileType === 'image/jpg' || fileType === 'image/png') {
          const imageFile = {
            uri: selectedImage.uri,
            type: fileType,
            name: selectedImage.fileName || 'profile_pic.jpg',
          };

          formik.setFieldValue('avatar', imageFile);
        } else {
          Alert.alert('Invalid file type', 'Please select a JPG, JPEG, or PNG image.');
        }
      }
    });
  };

  const handleUserUpdate = () => {
    formik.handleSubmit();
  };

  useEffect(() => {
    refreshAuthentication();
    getToken();
    GoogleSignin.configure({
      webClientId: GOOGLE_CLIENT_ID,
      iosClientId: GOOGLE_IOS_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  return {
    user,
    formError,
    selectedOption,
    setSelectedOption,
    dark,
    formik,
    selectImageFromGallery,
    handleUserUpdate,
    handleDelete,
    logout,
  };
};
