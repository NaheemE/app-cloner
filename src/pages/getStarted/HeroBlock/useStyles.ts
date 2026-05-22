import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { Colors, CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    carouselContainer: {
      width: '100%',
    },
    newsCardContainer: {
      padding: s(10),
      backgroundColor: colors.card,
      borderRadius: vs(15),
    },
    newsCardImage: {
      height: s(111),
      width: s(100),
      borderRadius: s(10),
    },
    newsCardTitle: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: colors.text,
      lineHeight: vs(21),
    },
    newsCardCategoryContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: s(15),
    },
    newsCardCategory: {
      marginLeft: s(10),
      color: '#999',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
    },
    separatorLine: {
      height: s(1),
      marginVertical: s(10),
      backgroundColor: colors.border,
    },
    imgContainer: {
      flex: 0.33,
    },
    detailsContainer: {
      flex: 0.67,
      gap: vs(5),
    },
    description: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#7B7B7B',
    },
    middleContainer: {
      flex: 1,
      flexDirection: 'row',
    },
    carouselImgWrapper: {
      width: '100%',
      height: vs(230),
      borderRadius: vs(15),
      overflow: 'hidden',
    },
    invertedTitle: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: Colors.white,
    },
    gradientWrapper: {
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
};
