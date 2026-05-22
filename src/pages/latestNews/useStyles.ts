import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
    },
    tagTitle: {
      fontSize: vs(21),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      alignSelf: 'center',
      color: '#3CB128',
      marginLeft: vs(10),
    },
    newsList: {
      flex: 1,
    },
    newsItem: {
      flexDirection: 'row',
      marginBottom: vs(20),
      borderRadius: vs(8),
      overflow: 'hidden',
    },
    image: {
      width: s(140),
      height: s(100),
      borderRadius: vs(8),
    },
    textContainer: {
      paddingVertical: vs(5),
      justifyContent: 'space-between',
      width: s(230),
      paddingLeft: vs(10),
      paddingRight: vs(5),
    },
    title: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    meta: {
      marginTop: vs(5),
    },
    timestamp: {
      fontSize: vs(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#888',
    },
    category: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#888',
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: vs(10),
      borderBottomWidth: vs(1),
    },
    loadMoreBtn: {
      paddingHorizontal: vs(20),
      paddingVertical: vs(8),
      borderRadius: vs(5),
      borderWidth: vs(1),
      borderColor: '#0087CD',
    },
    titleContainer: {
      flexDirection: 'row',
      padding: s(10),
    },
    categoryContainer: {
      flexDirection: 'row',
      gap: s(5),
    },
    loadMoreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(16),
    },
    loadMoreText: {
      color: '#0087CD',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    categorySub: {
      borderLeftWidth: s(1),
      paddingLeft: s(5),
      borderLeftColor: colors.border,
      flexShrink: 1,
    },
  });
};
