import { Text, View, Pressable, StatusBar, Dimensions } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import EmailLogin from './EmailLogin';
import OtpLogin from './OtpLogin';
import SocialLogin from './SocialLogin';
import { isAndroid } from '@src/utils';
import { AuthPrompt, LoginHeader, OTPInput, SlideIn } from '@src/components';
import { Routes } from '@src/route';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from './useStyles';
import { useLogin } from './useLogin';
import { useTranslation } from 'react-i18next';

const window = Dimensions.get('window');
const Login: React.FC<any> = () => {
  const { t } = useTranslation();
  const {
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
  } = useLogin();
  const styles = useStyles();
  return (
    <SafeAreaView style={[styles.main, { backgroundColor }]}>
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundColor}
      />
      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.contentContainerStyle, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <View style={styles.top}>
            <LoginHeader />
            <AuthPrompt
              promptText={t('DONT_HAVE_ACC')}
              actionText={t('SIGN_UP')}
              onActionPress={() => {
                navigation.navigate(Routes.Register);
              }}
            />
            <View style={styles.welcomeBackContainer}>
              <Text style={[styles.header, { color: colors.text }]}>{t('WELCOME_BACK')}</Text>
              <Text style={[styles.subHeader, { color: colors.text }]}>
                {t('LOG_INTO_YOUR_ACCOUNT')}
              </Text>
            </View>
            <SocialLogin />
          </View>
          <View style={styles.tabsContainer}>
            <Pressable
              style={[styles.tab, isEmailTab && styles.activeTab]}
              onPress={() => setTab('email')}
            >
              <Text
                style={[styles.tabText, { color: colors.text }, isEmailTab && styles.activeTabText]}
              >
                {t('LOGIN_WITH_EMAIL')}
              </Text>
            </Pressable>
            <Pressable
              style={[styles.tab, isOtpTab && styles.activeTab]}
              onPress={() => setTab('otp')}
            >
              <Text
                style={[styles.tabText, { color: colors.text }, isOtpTab && styles.activeTabText]}
              >
                {t('LOGIN_WITH_PHONE')}
              </Text>
            </Pressable>
          </View>
          {isEmailTab && <EmailLogin />}
          {isOtpTab && <OtpLogin formik={formik} loading={loading} />}
        </View>
        <View style={styles.block} />
      </KeyboardAwareScrollView>
      <SlideIn offset={window.height} visible={otpStatus}>
        <OTPInput
          isLoading={loading}
          verifyOtp={verifyOtp}
          number={number}
          timeLeft={timeLeft}
          resendLoading={resendLoading}
          otpRef={otpRef}
          onClose={() => {
            setOtpStatus(false);
          }}
          otp={otp}
          onOtpChange={setOtp}
          handleResendOtp={handleResendOtp}
        />
      </SlideIn>
    </SafeAreaView>
  );
};
export default Login;
