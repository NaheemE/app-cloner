import { Text, View, TextInput, KeyboardAvoidingView } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Ionicon from 'react-native-vector-icons/Ionicons';
import { Routes } from '@src/route';
import { AuthPrompt, LoginHeader, PrimaryButton } from '@src/components';
import { isAndroid } from '@src/utils';
import SocialLogin from '../login/SocialLogin';
import { inAppBrowser } from '@src/utils/inAppBrowser';
import { useStyles } from './useStyles';
import { useRegister } from './useRegister';
import { vs } from '@src/utils/scale';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

const Register: React.FC<any> = (props) => {
  const {
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    navigation,
    colors,
    isIOS,
    backgroundColor,
    formik,
  } = useRegister();

  const styles = useStyles();
  const { t } = useTranslation();

  return (
    <SafeAreaView style={[styles.main, { backgroundColor }]}>
      <KeyboardAvoidingView behavior={isIOS ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.contentContainerStyle}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>
            <View style={styles.top}>
              <LoginHeader onClose={() => navigation.navigate(Routes.Login)} />
              <AuthPrompt
                promptText={t('HAVE_AN_ACC')}
                actionText={t('SIGN_IN')}
                onActionPress={() => {
                  navigation.navigate(Routes.Login);
                }}
              />
              <View style={styles.welcomeContainer}>
                <Text style={[styles.header, { color: colors.text }]}>{t('GET_START')}</Text>
                <Text style={[styles.subHeader, { color: colors.text }]}>
                  {t('GET_START_EASY')}
                </Text>
              </View>
            </View>
            {isAndroid && <SocialLogin />}
            <View style={styles.form}>
              <TextInput
                style={[styles.input, { color: colors.text, backgroundColor: colors.background }]}
                placeholderTextColor={'grey'}
                placeholder={t('FULL_NAME')}
                onChangeText={formik.handleChange('fullName')}
                value={formik.values.fullName}
                onBlur={formik.handleBlur('fullName')}
              />
              {formik.touched.fullName && formik.errors.fullName && (
                <Text style={styles.errMsg}>{formik.errors.fullName}</Text>
              )}
              <TextInput
                style={[styles.input, { color: colors.text, backgroundColor: colors.background }]}
                placeholder={t('ENTER_EMAIL')}
                placeholderTextColor={'grey'}
                onChangeText={formik.handleChange('email')}
                value={formik.values.email}
                onBlur={formik.handleBlur('email')}
              />
              {formik.touched.email && formik.errors.email && (
                <Text style={styles.errMsg}>{formik.errors.email}</Text>
              )}
              <TextInput
                style={[styles.input, { color: colors.text, backgroundColor: colors.background }]}
                placeholder={t('MOBILE_NUM')}
                placeholderTextColor={'grey'}
                onChangeText={formik.handleChange('phoneNumber')}
                value={formik.values.phoneNumber}
                onBlur={formik.handleBlur('phoneNumber')}
                maxLength={10}
                keyboardType="phone-pad"
              />
              {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                <Text style={styles.errMsg}>{formik.errors.phoneNumber}</Text>
              )}
              <View style={[styles.pswdContainer, { backgroundColor: colors.background }]}>
                <TextInput
                  style={[styles.pswdInput, { color: colors.text }]}
                  placeholder={t('PASSWORD')}
                  placeholderTextColor={'grey'}
                  secureTextEntry={!showPassword}
                  onChangeText={formik.handleChange('password')}
                  value={formik.values.password}
                  onBlur={formik.handleBlur('password')}
                />
                <Ionicon
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={vs(20)}
                  onPress={() => setShowPassword(!showPassword)}
                  color={colors.text}
                />
              </View>
              {formik.touched.password && formik.errors.password && (
                <Text style={styles.errMsg}>{formik.errors.password}</Text>
              )}
              <View style={[styles.pswdContainer, { backgroundColor: colors.background }]}>
                <TextInput
                  style={[styles.pswdInput, { color: colors.text }]}
                  placeholder={t('CONFIRM_PASSWORD')}
                  placeholderTextColor={'grey'}
                  secureTextEntry={!showConfirmPassword}
                  onChangeText={formik.handleChange('confirmPassword')}
                  value={formik.values.confirmPassword}
                  onBlur={formik.handleBlur('confirmPassword')}
                />
                <Ionicon
                  name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={vs(20)}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  color={colors.text}
                />
              </View>
              {formik.touched.confirmPassword && formik.errors.confirmPassword && (
                <Text style={styles.errMsg}>{formik.errors.confirmPassword}</Text>
              )}
            </View>
            <PrimaryButton
              label={t('CREATE_ACC')}
              isLoading={formik.isSubmitting}
              containerStyle={{ marginTop: vs(20) }}
              onPress={() => {
                if (!formik.isSubmitting) {
                  formik.handleSubmit();
                }
              }}
            />
            <View style={styles.termsTxtContainer}>
              <Text style={{ ...styles.termsTextStyle, color: colors.text }}>
                {t('TERMS_MSG_1')}
                <Text
                  onPress={() => navigation.navigate(Routes.TermsCondition)}
                  style={styles.link}
                >
                  {t('TERMS_MSG_2')}
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Register;
