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
      fontSize: s(21),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      alignSelf: 'center',
      color: '#3CB128',
      marginLeft: s(10),
    },
    newsList: {
      flex: 1,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: s(10),
      borderBottomWidth: s(1),
      borderBottomColor: colors.border,
    },
    loadMoreBtn: {
      paddingHorizontal: s(20),
      paddingVertical: s(8),
      borderRadius: s(5),
      borderWidth: s(1),
      borderColor: '#0087CD',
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
    headerContainer: {
      flexDirection: 'row',
      padding: vs(10),
    },
    listContainer: {
      padding: s(10),
      minHeight: '80%',
    },
  });
};
