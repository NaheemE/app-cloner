import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: vs(8),
      paddingHorizontal: vs(8),
      backgroundColor: colors.border,
      borderRadius: vs(4),
    },
    titleText: {
      marginLeft: vs(5),
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      width: '95%',
    },
    contentContainer: {
      backgroundColor: colors.border,
      padding: vs(5),
    },
  });
};
