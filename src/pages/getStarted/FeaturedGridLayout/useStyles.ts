import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    newsImage: {
      width: '100%',
      height: s(200),
      borderRadius: vs(15),
    },
    textContainer: {
      paddingHorizontal: s(10),
      paddingTop: vs(10),
    },
    title: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    featuredTitle: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.invertedText,
    },
    gradientWrapper: {
      flex: 1,
      justifyContent: 'flex-end',
      padding: vs(10),
    },
  });
};
