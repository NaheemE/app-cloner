import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingVertical: vs(10),
      width: '100%',
    },
    socialBtnContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(16),
    },
    socialBtn: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      width: '100%',
      height: s(40),
      borderRadius: 5,
      justifyContent: 'center',
      gap: vs(8),
      borderColor: '#DEDEDE',
      backgroundColor: 'white',
    },
    socialLogo: {
      resizeMode: 'contain',
      height: s(20),
      width: s(20),
    },
    socialTxt: {
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    dividerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(5),
    },
    divider: {
      height: 1,
      backgroundColor: '#DBDBDB',
      flex: 1,
    },
    dividerText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
      color: colors.text,
    },
  });
};
