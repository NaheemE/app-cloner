import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useAuthPromptStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: vs(5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    text: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(15),
      color: colors.text,
    },
    linkText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(15),
      color: '#0087CD',
    },
  });
  return styles;
};

export const useLoginHeaderStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    topContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
    yellowBar: {
      flex: 0.1,
    },
    imageContainer: {
      flex: 0.8,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    img: {
      width: s(200),
      height: s(50),
      resizeMode: 'contain',
    },
    closeButton: {
      padding: vs(5),
      flex: 0.1,
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    closeIcon: {
      color: colors.text,
    },
  });
};

export const useOTPInputStyles = () => {
  const { colors, dark } = useTheme() as CustomTheme;
  const insets = useSafeAreaInsets();
  const backgroundColor = dark ? colors.background : '#F0F2F5';

  const styles = StyleSheet.create({
    otpContainer: {
      alignItems: 'center',
      flex: 1,
      paddingVertical: vs(15),
      paddingHorizontal: vs(30),
      backgroundColor,
      paddingTop: insets.top,
    },
    otpHeader: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(30),
      paddingBottom: vs(8),
      paddingTop: vs(50),
      color: colors.text,
    },
    containerOTP: {
      marginVertical: vs(20),
      paddingVertical: vs(10),
      paddingHorizontal: vs(5),
    },
    resendContainer: {
      width: '100%',
      alignItems: 'flex-end',
      paddingRight: vs(40),
    },
    resendText: {
      color: '#3B82F6',
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(14),
      textAlign: 'center',
      lineHeight: vs(24),
    },
    pinCodeContainer: {
      height: vs(50),
      width: vs(50),
      backgroundColor: '#FFFFFF',
      borderWidth: 2,
    },
    pinCodeText: {
      color: '#000',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      lineHeight: vs(24),
      fontSize: vs(20),
    },
    otpText: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(15),
      textAlign: 'center',
      lineHeight: vs(24),
      paddingHorizontal: vs(50),
      color: colors.text,
    },
  });
  return styles;
};
