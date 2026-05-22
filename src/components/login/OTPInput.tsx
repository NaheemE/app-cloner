import { Text, Pressable, View } from 'react-native';
import { OtpInput, OtpInputRef } from 'react-native-otp-entry';
import { formatTime, maskPhoneNumber, vs } from '@src/utils/index';
import { LoginHeader } from './LoginHeader';
import { PrimaryButton } from '../button';
import { useOTPInputStyles } from './useStyles';
import { useTranslation } from 'react-i18next';

interface OTPInputProps {
  number: string;
  timeLeft: number;
  resendLoading: boolean;
  otpRef: React.RefObject<OtpInputRef>;
  otp: string;
  isLoading: boolean;
  onOtpChange: (otp: string) => void;
  handleResendOtp: (phoneNumber: string) => void;
  verifyOtp: (number: string, otp: string) => void;
  onClose: () => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  number,
  timeLeft,
  resendLoading,
  otpRef,
  otp,
  isLoading,
  onOtpChange,
  handleResendOtp,
  verifyOtp,
  onClose,
}) => {
  const { t } = useTranslation();
  const styles = useOTPInputStyles();
  const showButton = otp.length === 6;

  return (
    <View style={styles.otpContainer}>
      <LoginHeader onClose={onClose} />
      <Text style={styles.otpHeader}>{t('OTP_VERIFICATION')}</Text>
      <Text style={styles.otpText}>
        {t('OTP_VERIFICATION_DESC')}
        {maskPhoneNumber(number)}
      </Text>
      <OtpInput
        ref={otpRef}
        numberOfDigits={6}
        focusColor="#000000"
        type="numeric"
        theme={{
          containerStyle: styles.containerOTP,
          pinCodeContainerStyle: styles.pinCodeContainer,
          pinCodeTextStyle: styles.pinCodeText,
        }}
        onTextChange={onOtpChange}
      />
      <View style={styles.resendContainer}>
        {timeLeft > 0 ? (
          <Text style={styles.resendText}>
            {t('RESEND_IN')}
            {formatTime(timeLeft)}
          </Text>
        ) : (
          <Pressable disabled={resendLoading} onPress={() => handleResendOtp(number)}>
            <Text style={styles.resendText}>{t('RESEND_OTP')}</Text>
          </Pressable>
        )}
      </View>
      {showButton && (
        <PrimaryButton
          label="Verify"
          isLoading={isLoading}
          containerStyle={{ marginTop: vs(10) }}
          onPress={() => verifyOtp(number, otp)}
        />
      )}
    </View>
  );
};
