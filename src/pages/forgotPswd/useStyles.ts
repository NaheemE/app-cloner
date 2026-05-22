import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';

export const useStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    main: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContainer: {
      justifyContent: 'space-between',
      flexGrow: 1,
    },
    container: {
      width: '90%',
      alignSelf: 'center',
    },
    top: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: s(20),
      marginBottom: s(30),
    },
    img: {
      width: s(200),
      height: s(50),
      resizeMode: 'contain',
      marginBottom: s(20),
    },
    form: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(15),
      height: s(389),
      marginBottom: s(30),
    },
    input: {
      borderWidth: 1,
      borderColor: '#DBDBDB',
      borderRadius: s(6),
      width: '100%',
      height: vs(55),
      paddingHorizontal: vs(20),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    btn: {
      backgroundColor: '#0087CD',
      borderRadius: s(8),
      height: vs(45),
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(20),
      width: '100%',
    },
    errMsg: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      marginTop: vs(-10),
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    forgotText: {
      color: '#0087CD',
      alignSelf: 'flex-end',
      marginTop: s(-10),
    },
    label: {
      alignSelf: 'flex-start',
      marginStart: vs(5),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    sentText: {
      alignSelf: 'flex-start',
      marginStart: vs(2),
      color: '#22c55e',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    btnText: {
      color: 'white',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    text: {
      color: colors.text,
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    createText: {
      color: '#0087CD',
    },
  });
};
