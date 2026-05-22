import { useEffect, useState } from 'react';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Config from 'react-native-config';
import showToast from '@src/utils/showToast';
import { Routes } from '@src/route';
import { CustomTheme } from '@src/utils/theme';
import { Platform } from 'react-native';
import { useTranslation } from 'react-i18next';
import { NavigationProp } from '@src/types';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { GOOGLE_CLIENT_ID, GOOGLE_IOS_CLIENT_ID } from '@src/data';

export const useRegister = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const navigation = useNavigation<NavigationProp>();
  const { colors, dark } = useTheme() as CustomTheme;
  const { t } = useTranslation();
  const isIOS = Platform.OS === 'ios';
  const backgroundColor = dark ? colors.background : '#F0F2F5';

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema: Yup.object({
      fullName: Yup.string().trim().required(t('NAME_REQUIRED')),
      email: Yup.string().email(t('ENTER_VALID_EMAIL')).trim().required(t('EMAIL_REQUIRED')),
      phoneNumber: Yup.string()
        .matches(/^\d{10}$/, t('PHONE_NUM_VALIDATION'))
        .required(t('PHONE_NUM_REQUIRED')),
      password: Yup.string()
        .min(8, t('PASSWORD_LENGTH_VALIDATION'))
        .matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_])[^\s]+$/, t('PASSWORD_VALIDATION'))
        .required(t('PASSWORD_REQUIRED')),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], t('PASSWORD_SAME_VALIDATION'))
        // .matches(/^\S+$/, 'No spaces allowed')
        .required(t('PASSWORD_REQUIRED')),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        const nameParts = values?.fullName?.trim()?.split(' ');
        const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/users/reader-user`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            fullName: values?.fullName,
            firstName: nameParts[0],
            lastName: nameParts[1] || '',
            email: values.email,
            password: values.password,
            phoneNumber: values.phoneNumber,
          }),
        });
        if (response.ok) {
          showToast(t('REGISTER_MSG'));
          navigation.navigate(Routes.Login);
        } else {
          showToast('User already exists');
        }
        resetForm();
      } catch (error) {
        console.error('Error during submission:', error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_CLIENT_ID,
      iosClientId: GOOGLE_IOS_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  return {
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    navigation,
    colors,
    dark,
    isIOS,
    backgroundColor,
    formik,
  };
};
