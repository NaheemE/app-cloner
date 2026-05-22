import { useState, useEffect } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Config from 'react-native-config';
import EncryptedStorage from 'react-native-encrypted-storage';
import showToast from '@src/utils/showToast';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { useTranslation } from 'react-i18next';

type EmailLoginRouteParams = {
  from?: string;
};

type EmailLoginRouteProp = RouteProp<{ EmailLogin: EmailLoginRouteParams }, 'EmailLogin'>;

export const useEmailLogin = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [userCredentials, setUserCredentials] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [isEnabled, setIsEnabled] = useState(false);

  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<EmailLoginRouteProp>();
  const { from } = route.params || {};
  const { t } = useTranslation();

  useEffect(() => {
    const getCredentials = async () => {
      const credentials = await EncryptedStorage.getItem('user_credentials');
      if (credentials) {
        const { email, password, rememberMe } = JSON.parse(credentials);
        setUserCredentials({ email, password, rememberMe });
        setIsEnabled(rememberMe);
      }
    };
    getCredentials();
  }, []);

  const saveToken = async (response: Response, isGoogleLogin: boolean) => {
    const cookie = response.headers.get('set-cookie');
    if (cookie) {
      const tokenMatch = cookie.match(/payload-token=([^;]+)/);
      if (tokenMatch) {
        const token = tokenMatch[1];
        try {
          await EncryptedStorage.setItem('token', token);
          await EncryptedStorage.setItem('isGoogleLogin', JSON.stringify(isGoogleLogin));
        } catch (error) {
          console.error('Failed to store Payload Token in AsyncStorage:', error);
        }
      } else {
        console.log('Payload Token not found in Set-Cookie.');
      }
    }
  };

  const removeUserCredentials = async () => {
    try {
      await EncryptedStorage.removeItem('user_credentials');
    } catch (error) {
      console.log('Error removing user credentials:', error);
    }
  };

  const formik = useFormik({
    initialValues: {
      email: userCredentials.email ? userCredentials.email : '',
      password: userCredentials.password ? userCredentials.password : '',
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      email: Yup.string().email(t('ENTER_VALID_EMAIL')).trim().required(t('EMAIL_REQUIRED')),
      password: Yup.string()
        .min(8, t('PASSWORD_LENGTH_VALIDATION'))
        .required(t('PASSWORD_REQUIRED')),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const response = await fetch(`${Config.PUBLIC_API_URL}/api/users/login`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: values.email,
            password: values.password,
          }),
          credentials: 'include',
        });

        if (response.ok) {
          showToast(t('LOG_IN_MSG'));
          saveToken(response, false);
          if (isEnabled) {
            await EncryptedStorage.setItem(
              'user_credentials',
              JSON.stringify({
                email: values.email,
                password: values.password,
                rememberMe: isEnabled,
              }),
            );
          } else {
            await removeUserCredentials();
          }

          if (from) {
            navigation.goBack();
          } else {
            navigation.replace(Routes.GetStarted);
          }
        } else {
          const errorData = await response.json();
          showToast(errorData?.errors[0]?.message || 'Invalid credentials!');
          return;
        }
        resetForm();
      } catch (error) {
        console.error('Error during submission:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return {
    showPassword,
    setShowPassword,
    isEnabled,
    toggleSwitch,
    navigation,
    formik,
  };
};
