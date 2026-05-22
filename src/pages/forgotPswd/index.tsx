import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import React from 'react';
import DFooter from '@src/components/dFooter';
import { Routes } from '@src/route';
import { s } from '@src/utils/scale';
import { PrajaSaktiIcon } from '@src/assets';
import { useStyles } from './useStyles';
import { useForgotPassword } from './useForgotPassword';
import { SafeAreaView } from 'react-native-safe-area-context';
const ForgotPswd = () => {
  const { t } = useTranslation();
  const { isEmailSent, formik, navigation } = useForgotPassword();
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.main}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContainer}
        >
          <View style={styles.container}>
            <View style={styles.top}>
              <PrajaSaktiIcon width={s(200)} height={s(50)} />
            </View>
            <View style={styles.form}>
              <Text style={styles.label}>{t('RESET_PSWD_DESC')}</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Email"
                onChangeText={formik.handleChange('email')}
                value={formik.values.email}
                onBlur={formik.handleBlur('email')}
                placeholderTextColor={'grey'}
              />
              {formik.touched.email && formik.errors.email && (
                <Text style={styles.errMsg}>{formik.errors.email}</Text>
              )}
              {isEmailSent && <Text style={styles.sentText}>{t('RESET_EMAIL_SENT_DESC')}</Text>}
              <Pressable
                style={styles.btn}
                onPress={() => {
                  if (!formik.isSubmitting) {
                    formik.handleSubmit();
                  }
                }}
              >
                {formik.isSubmitting ? (
                  <ActivityIndicator color="white" size="small" />
                ) : (
                  <Text style={styles.btnText}>{t('SEND_ME_LINK')}</Text>
                )}
              </Pressable>
              <Text style={styles.text}>
                {t('NOT_REGISTERED_YET')}{' '}
                <Text
                  style={styles.createText}
                  onPress={() => navigation.navigate(Routes.Register)}
                >
                  {t('CREATE_AN_ACCOUNT')}
                </Text>
              </Text>
            </View>
          </View>
          <DFooter />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default ForgotPswd;
