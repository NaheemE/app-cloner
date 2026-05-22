import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    newsItem: {
      flexDirection: 'row',
      marginBottom: vs(20),
      borderRadius: vs(8),
      overflow: 'hidden',
      gap: vs(10),
    },
    image: {
      width: s(140),
      height: s(100),
      borderRadius: s(8),
    },
    textContainer: {
      flex: 1,
    },
    title: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: colors.text,
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginTop: vs(5),
      alignItems: 'center',
    },
    category: {
      fontSize: vs(11),
      color: colors.category,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
    },
    subCategory: {
      fontSize: vs(11),
      color: colors.subCategory,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
      flexShrink: 1,
    },
    verticalLine: {
      width: vs(1),
      height: '80%',
      backgroundColor: colors.border,
      marginHorizontal: vs(5),
    },
  });
};
