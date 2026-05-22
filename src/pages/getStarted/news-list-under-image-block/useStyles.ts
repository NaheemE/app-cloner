import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    featuredContainer: {
      position: 'relative',
      marginBottom: vs(20),
    },
    featuredImage: {
      width: '100%',
      height: s(200),
    },
    overlay: {
      position: 'absolute',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: vs(10),
      borderRadius: vs(5),
      width: '100%',
      height: s(200),
    },
    featuredTitle: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#fff',
    },
    articlesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      padding: vs(20),
      margin: vs(20),
      borderRadius: vs(10),
      marginTop: vs(-80),
      backgroundColor: colors.background,
    },
    articleContainer: {
      width: '48%',
      marginBottom: vs(15),
    },
    articleImage: {
      width: '100%',
      height: vs(100),
      borderRadius: vs(10),
    },
    articleTitle: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      marginTop: vs(5),
      color: colors.text,
    },
  });
};
