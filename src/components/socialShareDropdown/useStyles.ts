import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';

export const useStyles = (getLeftPosition: () => number) => {
  const { colors } = useTheme();

  return StyleSheet.create({
    dropDown: {
      position: 'absolute',
      left: getLeftPosition(),
      width: vs(140),
      backgroundColor: colors.background,
      paddingVertical: vs(5),
      paddingHorizontal: vs(7),
      borderRadius: vs(5),
      elevation: vs(8),
    },
    dropdownListText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
      fontSize: vs(12),
    },
    dropDownBtn: {
      borderBottomColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(5),
      paddingVertical: vs(8),
      paddingHorizontal: vs(3),
    },
  });
};
