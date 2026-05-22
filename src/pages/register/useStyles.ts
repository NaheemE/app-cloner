import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    main: {
      flex: 1,
      backgroundColor: 'white',
    },
    top: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: s(20),
      marginBottom: s(30),
    },
    header: {
      fontSize: vs(20),
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textAlign: 'center',
    },
    subHeader: {
      color: '#7E7E7E',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    form: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(15),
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
      backgroundColor: 'white',
    },
    termsTxtContainer: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: vs(20),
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
      backgroundColor: 'white',
    },
    pswdInput: {
      width: '90%',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    errMsg: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      marginTop: s(-8),
      fontSize: vs(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    container: {
      width: '100%',
      alignSelf: 'center',
    },
    termsTextStyle: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      textAlign: 'center',
      lineHeight: vs(20),
    },
    welcomeContainer: {
      marginTop: vs(30),
    },
    contentContainerStyle: {
      paddingHorizontal: vs(30),
      paddingBottom: vs(30),
    },
    link: {
      color: colors.primaryBlue,
    },
  });
};
