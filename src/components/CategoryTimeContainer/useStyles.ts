import { ColorValue, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = (invertTextColor: boolean, categoryTextColor: ColorValue | null) => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      marginVertical: s(10),
      flexDirection: 'row',
    },
    category: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textTransform: 'uppercase',
      color: invertTextColor
        ? colors.invertedText
        : categoryTextColor
        ? categoryTextColor
        : colors.category,
    },
    subCategory: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#999',
      textTransform: 'uppercase',
    },
    verticalLine: {
      width: s(1),
      height: '100%',
      backgroundColor: invertTextColor ? colors.border : colors.vLine,
      marginHorizontal: 10,
    },
  });
};
