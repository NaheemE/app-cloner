import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingHorizontal: vs(10),
      marginVertical: vs(5),
    },
    headerWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: vs(10),
    },
    viewMoreText: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(12),
      color: colors.subCategory,
    },
  });
};
