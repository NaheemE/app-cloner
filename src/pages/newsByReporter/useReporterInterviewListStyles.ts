import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    contentContainer: {
      flex: 1,
      justifyContent: 'space-between',
    },
    container: {
      padding: s(10),
      minHeight: '82%',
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
      color: colors.text,
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginTop: s(5),
    },
    timestamp: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#888',
    },
    category: {
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#888',
      marginLeft: s(10),
    },
    header: {
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      fontSize: s(20),
      color: '#3CB128',
      marginLeft: s(10),
    },
    loadMoreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: s(16),
      marginBottom: s(10),
    },
    mainContainer: {
      backgroundColor: colors.background,
    },
  });
};
