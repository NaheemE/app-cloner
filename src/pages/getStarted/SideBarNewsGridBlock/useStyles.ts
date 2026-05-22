import { StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { Colors, CustomTheme } from '@src/utils/theme';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    titleText: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      width: '65%',
    },
    carouselContainer: {
      justifyContent: 'center',
    },
    carouselCard: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: vs(15),
      overflow: 'hidden',
      gap: vs(10),
      width: width - vs(10),
    },
    carouselImage: {
      width: '30%',
      height: width * 0.2,
      borderRadius: vs(15),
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
