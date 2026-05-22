import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';

export const useStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    scrollContainer: {
      paddingHorizontal: s(10),
      flexDirection: 'row',
      alignItems: 'center',
    },
    categoryContainer: {
      marginHorizontal: vs(10),
      alignItems: 'center',
    },
    categoryText: {
      marginTop: vs(5),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text, // Use theme color
      textAlign: 'center',
    },
  });
};
