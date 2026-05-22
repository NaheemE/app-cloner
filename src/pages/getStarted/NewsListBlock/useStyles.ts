import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    cardContainer: {
      backgroundColor: '#ffffff',
      overflow: 'hidden',
      paddingHorizontal: vs(10),
      paddingVertical: vs(12),
      flexDirection: 'row',
      alignItems: 'center',
    },
    titleText: {
      width: s(230),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginLeft: s(5),
      fontSize: s(15),
      paddingHorizontal: vs(5),
      height: vs(75),
    },
    img: {
      height: s(95),
      width: s(130),
      borderRadius: s(10),
      resizeMode: 'cover',
    },
    categoryContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: s(10),
      marginTop: s(10),
    },
    divider: {
      height: '90%',
      width: s(1),
      marginHorizontal: vs(10),
      justifyContent: 'center', // note: verify if this does anything for a line
    },
    subText: {
      textTransform: 'uppercase',
      fontSize: s(13),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    separator: {
      height: s(0.4),
      backgroundColor: colors.border,
    },
    newsTitleContainer: {
      marginLeft: vs(10),
    },
  });
};
