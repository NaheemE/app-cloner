import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    form: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(15),
      marginTop: vs(15),
      paddingVertical: s(10),
    },
    input: {
      borderWidth: 1,
      borderColor: '#DBDBDB',
      borderRadius: s(6),
      width: '100%',
      height: vs(50),
      paddingHorizontal: vs(20),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      backgroundColor: colors.background,
      color: colors.text,
    },
    btn: {
      borderRadius: s(8),
      height: vs(45),
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(20),
      width: '100%',
      borderWidth: 0.5,
    },
    btnText: {
      color: 'black',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    pswdContainer: {
      borderWidth: 1,
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderColor: '#DBDBDB',
      borderRadius: s(6),
      height: vs(50),
      paddingHorizontal: vs(15),
      backgroundColor: colors.background,
    },
    pswdInput: {
      width: '90%',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    errMsg: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      marginTop: s(-10),
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    forgotText: {
      color: 'rgb(217, 63, 33)',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    forgotPswdContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingRight: s(5),
      gap: s(5),
    },
    rememberMeText: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    registerText: {
      color: 'black',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    registerLink: {
      color: '#0087CD',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
