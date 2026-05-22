import { useState, useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { useRoute, RouteProp, useNavigation, useTheme } from '@react-navigation/native';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Config from 'react-native-config';
import showToast from '@src/utils/showToast';
import EncryptedStorage from 'react-native-encrypted-storage';
import { Routes } from '@src/route';
import { OtpInputRef } from 'react-native-otp-entry';
import { CustomTheme } from '@src/utils/theme';
import { useTranslation } from 'react-i18next';

type OTPLoginRouteParams = {
  from?: string;
};
type OTPLoginRouteProp = RouteProp<{ OTPLogin: OTPLoginRouteParams }, 'OTPLogin'>;

export const useLogin = () => {
  const [tab, setTab] = useState('email');
  const isIOS = Platform.OS === 'ios';
  const { colors, dark } = useTheme() as CustomTheme;
  const navigation = useNavigation<any>();
  const backgroundColor = dark ? colors.background : '#F0F2F5';
  const [number, setNumber] = useState('');
  const [otpStatus, setOtpStatus] = useState(false);
  const [otp, setOtp] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const otpRef = useRef<OtpInputRef>(null);
  const route = useRoute<OTPLoginRouteProp>();
  const { from } = route.params || {};
  const isEmailTab = tab === 'email';
  const isOtpTab = tab === 'otp';
  const { t } = useTranslation();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prevTime) => prevTime - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  const handleResendOtp = async (PhoneNumber: string) => {
    if (resendLoading) {
      return;
    }
    setResendLoading(true);
    try {
      const response = await fetch(`${Config.PUBLIC_API_URL}/api/auth/resend-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber: PhoneNumber }),
      });
      const result = await response.json();
      if (response.ok) {
        showToast('OTP Sent!');
        setTimeLeft(120);
        if (result.otp) {
        }
      } else {
        showToast('Request failed.Try again');
      }
    } catch (error) {
      console.log('Error fetching OTP', error);
      showToast('An unexpected error occurred. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const handleApiCall = async (phoneNumber: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${Config.PUBLIC_API_URL}/api/auth/mobile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber: phoneNumber }),
      });
      const result = await response.json();
      if (response.ok) {
        showToast('OTP Sent!');
        setOtpStatus(true);
        setTimeLeft(120);
      } else {
        showToast(result.error || 'Request failed.Try again');
      }
    } catch (error) {
      console.log('Error fetching OTP', error);
      showToast('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const saveToken = async (response: Response) => {
    const cookie = response.headers.get('set-cookie');
    if (cookie) {
      const tokenMatch = cookie.match(/payload-token=([^;]+)/);
      if (tokenMatch) {
        const token = tokenMatch[1];
        try {
          await EncryptedStorage.setItem('token', token);
        } catch (error) {
          console.error('Failed to store Payload Token in AsyncStorage:', error);
        }
      } else {
        console.log('Payload Token not found in Set-Cookie.');
      }
    }
  };

  const verifyOtp = async (phoneNumber: string, otpPin: string) => {
    try {
      setLoading(true);
      const response = await fetch(`${Config.PUBLIC_API_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          phoneNumber: phoneNumber,
          otp: otpPin,
        }),
        credentials: 'include',
      });
      const result = await response.json();
      if (response.ok) {
        showToast(t('LOG_IN_MSG'));
        saveToken(response);
        if (from) {
          navigation.goBack();
        } else {
          navigation.replace(Routes.GetStarted);
        }
      } else {
        if (otpRef.current) {
          otpRef.current.clear();
        }
        showToast(result.error);
      }
    } catch (error) {
      showToast('An unexpected error occurred. Please try again.');
    } finally {
      // setOtpStatus(true);
      setLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      phoneNumber: '',
    },
    validationSchema: Yup.object({
      phoneNumber: Yup.string()
        .matches(/^\d{10}$/, t('PHONE_NUM_VALIDATION'))
        .required(t('PHONE_NUM_REQUIRED')),
    }),
    onSubmit: async (values) => {
      setNumber(values.phoneNumber);
      handleApiCall(values.phoneNumber);
    },
  });

  return {
    tab,
    setTab,
    isIOS,
    colors,
    dark,
    backgroundColor,
    number,
    otpStatus,
    setOtpStatus,
    otp,
    setOtp,
    timeLeft,
    loading,
    resendLoading,
    otpRef,
    isEmailTab,
    isOtpTab,
    handleResendOtp,
    verifyOtp,
    formik,
    navigation,
  };
};
