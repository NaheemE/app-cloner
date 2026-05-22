import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingRight: vs(5),
    },
    text: {
      backgroundColor: '#fdeced',
      color: colors.primaryBlue,
      paddingVertical: vs(1),
      paddingHorizontal: vs(5),
      borderRadius: vs(4),
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textTransform: 'uppercase',
      marginBottom: vs(-3),
    },
  });
};
