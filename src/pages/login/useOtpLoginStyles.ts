import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      height: s(372),
      paddingVertical: s(10),
      marginTop: vs(15),
    },
    input: {
      borderWidth: 1,
      borderColor: '#DBDBDB',
      borderRadius: s(6),
      width: '100%',
      height: vs(50),
      paddingHorizontal: vs(20),
      fontSize: vs(14),
      backgroundColor: colors.background,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    btn: {
      backgroundColor: '#202630',
      borderRadius: s(8),
      height: s(45),
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(20),
      width: '100%',
    },
    errText: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      marginTop: vs(10),
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    otpContainer: {
      // borderWidth: 2,
      alignItems: 'center',
    },
    otpHeader: {
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(20),
      paddingBottom: s(10),
    },
    containerOTP: {
      marginVertical: s(30),
      paddingVertical: s(10),
      paddingHorizontal: s(5),
    },
    pinCodeContainer: {
      height: s(50),
      width: s(45),
    },
    otpText: {
      color: 'black',
    },
    statusText: {
      color: 'white',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
