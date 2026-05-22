import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      padding: vs(16),
    },
    text: {
      fontSize: vs(14),
      lineHeight: vs(22),
    },
    title: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(20),
      marginBottom: vs(5),
      color: colors.text,
    },
    description: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(16),
      marginBottom: vs(15),
      color: colors.text,
    },
  });
};
