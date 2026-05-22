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
      color: '#0087CD',
      marginLeft: s(10),
      textTransform: 'uppercase',
    },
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
    },
    textContainer: {
      padding: s(10),
      flex: 1,
      justifyContent: 'space-between',
    },
    title: {
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginTop: s(5),
    },
    timestamp: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    category: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginLeft: s(10),
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: s(10),
      borderBottomWidth: s(1),
    },
    loadMore: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(16),
    },
    viewStyle: {
      padding: s(10),
      minHeight: '82%',
    },
    header: {
      flexDirection: 'row',
      padding: vs(10),
    },
    backIcon: {
      marginTop: s(3),
    },
  });
};
