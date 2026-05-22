import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingHorizontal: vs(10),
      marginVertical: vs(10),
    },
    featuredContainer: {
      marginBottom: vs(20),
    },
    featuredImage: {
      width: '100%',
      height: s(224),
      borderRadius: vs(15),
      marginTop: vs(10),
    },
    featuredTitle: {
      fontSize: vs(22),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      paddingHorizontal: vs(10),
    },
    articlesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      padding: 20,
      margin: 20,
      borderRadius: 10,
      backgroundColor: colors.background,
    },
    articleContainer: {
      marginBottom: s(15),
      padding: s(10),
      backgroundColor: colors.card,
      borderRadius: vs(15),
    },
    articleImage: {
      width: vs(105),
      height: vs(110),
      borderRadius: s(10),
    },
    articleTitle: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: colors.text,
    },
    middleContainer: {
      flexDirection: 'row',
      marginVertical: vs(5),
      gap: vs(5),
      paddingRight: vs(10),
    },
    imgContainer: {
      flex: 0.3,
    },
    detailsContainer: {
      flex: 0.7,
      justifyContent: 'space-between',
      marginBottom: vs(-10),
      paddingRight: vs(10),
    },
    description: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: '#7B7B7B',
      marginTop: vs(5),
    },
  });
};
