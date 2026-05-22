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
      paddingHorizontal: s(10),
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: s(10),
      borderBottomWidth: s(1),
    },
    backButton: {
      marginRight: s(10),
    },
    searchInput: {
      flex: 1,
      fontSize: vs(16),
      paddingVertical: vs(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    sectionTitle: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginVertical: vs(20),
    },
    keyword: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginVertical: vs(5),
    },
    newsList: {
      paddingBottom: vs(100),
      flex: 1,
    },
    newsItem: {
      flexDirection: 'row',
      marginBottom: vs(20),
      borderRadius: vs(8),
      overflow: 'hidden',
      alignItems: 'center',
    },
    image: {
      width: s(140),
      height: s(100),
      borderRadius: s(8),
    },
    textContainer: {
      padding: vs(10),
      flex: 1,
      justifyContent: 'space-between',
    },
    title: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#000',
      flex: 3,
    },
    timestamp: {
      fontSize: vs(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginTop: vs(5),
      color: colors.category,
    },
    category: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#000',
      textTransform: 'uppercase',
    },
    loadMoreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(16),
    },
    subCategory: {
      color: '#000',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    listContaier: {
      flexGrow: 1,
    },
    activityIndicator: {
      marginTop: s(50),
    },
    emptyMessage: {
      marginTop: vs(50),
    },
    keywordsContainer: {
      marginBottom: vs(10),
    },
  });
};
