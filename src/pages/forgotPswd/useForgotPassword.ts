import { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Config from 'react-native-config';
import showToast from '@src/utils/showToast';
import { Routes } from '@src/route';
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '@src/types/common';

export const useForgotPassword = () => {
  const [isEmailSent, setIsEmailSent] = useState(false);
  const navigation = useNavigation<NavigationProp>();

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email().trim().required('*Required'),
    }),
    onSubmit: async (values) => {
      try {
        setIsEmailSent(false);

        const response = await fetch(`${Config.PUBLIC_API_URL}/api/users/forgot-password`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email: values.email }),
        });
        if (!response.ok) {
          const errorData = await response.json();
          console.warn('response not ok', errorData);
          return;
        }
        showToast('Reset link sent to your email.');
        setIsEmailSent(true);
        navigation.navigate(Routes.Login);
      } catch (err: any) {
        console.warn('forgot password err', err);
      }
    },
  });

  return {
    isEmailSent,
    formik,
    navigation, // exported incase needed by component
  };
};
