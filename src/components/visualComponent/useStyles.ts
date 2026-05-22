import { StyleSheet } from 'react-native';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme, vs } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    containerBox: {
      elevation: 8,
      backgroundColor: colors.border,
      padding: 5,
      marginVertical: vs(15)
    },
    title: {
      fontSize: 18,
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginVertical: 10,
      color: colors.text,
      paddingHorizontal: 5,
    },
  });
};
