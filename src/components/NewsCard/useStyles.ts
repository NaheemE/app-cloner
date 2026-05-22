import { StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    cardContainer: {
      width: width - s(20),
      borderRadius: s(10),
      overflow: 'hidden',
      marginBottom: s(15),
      marginHorizontal: s(10),
      shadowColor: '#000',
      shadowOffset: { width: 0, height: s(2) },
      shadowOpacity: 0.1,
      shadowRadius: s(5),
      padding: s(5),
      backgroundColor: colors.background,
    },
    newsImage: {
      width: '100%',
      height: s(200),
      borderTopRightRadius: vs(15),
      borderTopLeftRadius: vs(15),
    },
    textContainer: {
      padding: s(10),
    },
    title: {
      fontSize: vs(22),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
  });
};
