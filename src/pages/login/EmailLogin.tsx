import { Text, TextInput, View } from 'react-native';
import Ionicon from 'react-native-vector-icons/Ionicons';
import { vs } from '@src/utils/scale';
import { Routes } from '@src/route';
import { PrimaryButton, SquareRadioButton } from '@src/components';
import { useStyles } from './useEmailLoginStyles';
import { useEmailLogin } from './useEmailLogin';
import { useTranslation } from 'react-i18next';

const EmailLogin = () => {
  const { showPassword, setShowPassword, isEnabled, toggleSwitch, navigation, formik } =
    useEmailLogin();
  const { t } = useTranslation();
  const styles = useStyles();

  return (
    <View style={styles.form}>
      <TextInput
        style={styles.input}
        placeholder={t('ENTER_EMAIL')}
        placeholderTextColor={'grey'}
        onChangeText={formik.handleChange('email')}
        value={formik.values.email}
        onBlur={formik.handleBlur('email')}
      />
      {formik.touched.email && formik.errors.email && (
        <Text style={styles.errMsg}>{formik.errors.email}</Text>
      )}
      <View style={styles.pswdContainer}>
        <TextInput
          style={styles.pswdInput}
          placeholderTextColor={'grey'}
          placeholder={t('PASSWORD')}
          secureTextEntry={!showPassword}
          onChangeText={formik.handleChange('password')}
          value={formik.values.password}
          onBlur={formik.handleBlur('password')}
        />
        <Ionicon
          name={!showPassword ? 'eye-off-outline' : 'eye-outline'}
          color={'grey'}
          size={vs(20)}
          onPress={() => setShowPassword(!showPassword)}
        />
      </View>
      {formik.touched.password && formik.errors.password && (
        <Text style={styles.errMsg}>{formik.errors.password}</Text>
      )}
      <View style={styles.forgotPswdContainer}>
        <View style={styles.switchContainer}>
          <SquareRadioButton label={t('REMEMBER_ME')} selected={isEnabled} onPress={toggleSwitch} />
        </View>
        <Text style={styles.forgotText} onPress={() => navigation.navigate(Routes.ForgotPswd)}>
          {t('FORGOT_PASSWORD')}
        </Text>
      </View>
      <PrimaryButton
        label={t('LOG_IN')}
        isLoading={formik.isSubmitting}
        containerStyle={{ marginTop: vs(10) }}
        onPress={() => {
          if (!formik.isSubmitting) {
            formik.handleSubmit();
          }
        }}
      />
    </View>
  );
};

export default EmailLogin;
