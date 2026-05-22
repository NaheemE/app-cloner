import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    newsItem: {
      flexDirection: 'row',
      marginBottom: s(20),
      borderRadius: s(8),
      overflow: 'hidden',
    },
    image: {
      width: s(140),
      height: s(100),
      borderRadius: s(8),
      backgroundColor: '#ccc',
    },
    textContainer: {
      padding: s(10),
      flex: 1,
      justifyContent: 'space-between',
    },
    title: {
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(21),
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginTop: s(5),
    },
    timestamp: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.category,
    },
    category: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginLeft: s(10),
      color: colors.subCategory,
    },
  });
};
