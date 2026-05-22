import { Text, TextInput, View } from 'react-native';
import { vs } from '@src/utils/scale';
import { PrimaryButton } from '@src/components';
import { FormikProps } from 'formik';
import { useStyles } from './useOtpLoginStyles';
import { useTranslation } from 'react-i18next';

interface FormValues {
  phoneNumber: string;
}
type OtpLoginProps = {
  loading: boolean;
  formik: FormikProps<FormValues>;
};

const OtpLogin = ({ formik, loading }: OtpLoginProps) => {
  const styles = useStyles();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={t('ENTER_PHONE_NUM')}
        keyboardType="phone-pad"
        onChangeText={formik.handleChange('phoneNumber')}
        value={formik.values.phoneNumber}
        placeholderTextColor={'grey'}
        maxLength={10}
      />
      {formik.touched.phoneNumber && formik.errors.phoneNumber && (
        <Text style={styles.errText}>{formik.errors.phoneNumber}</Text>
      )}

      <PrimaryButton
        isLoading={formik.isSubmitting || loading}
        containerStyle={{ marginTop: vs(25) }}
        onPress={() => formik.handleSubmit()}
        label={t('LOG_IN')}
      />
    </View>
  );
};

export default OtpLogin;
