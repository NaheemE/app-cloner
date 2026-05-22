import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { Colors, CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    main: {
      flex: 1,
      marginVertical: vs(10),
      paddingHorizontal: vs(10),
      height: vs(450),
    },
    imgBg: {
      width: '100%',
      height: vs(270),
      borderRadius: vs(15),
      overflow: 'hidden',
      resizeMode: 'cover',
      position: 'relative',
    },
    titleText: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: Colors.white,
      textAlign: 'center',
    },
    carouselCard: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: vs(15),
      overflow: 'hidden',
    },
    carouselImage: {
      width: '100%',
      height: vs(224),
      borderRadius: vs(15),
      justifyContent: 'flex-end',
    },
    content: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: Colors.lightGrey,
    },
    gradientWrapper: {
      flex: 1,
      padding: vs(10),
      marginTop: vs(20),
    },
    carouselWrapper: {
      alignSelf: 'center',
      position: 'absolute',
      bottom: '0%',
    },
    carouselImageContainer: {
      flex: 1,
      justifyContent: 'space-between',
      paddingHorizontal: vs(15),
      paddingBottom: vs(10),
    },
    viewMoreWrapper: {
      backgroundColor: '#EAB308',
      borderRadius: vs(8),
      alignSelf: 'flex-end',
      marginRight: vs(10),
      marginBottom: vs(5),
    },
    viewMoreText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      paddingVertical: vs(8),
      paddingHorizontal: vs(10),
    },
  });
};
