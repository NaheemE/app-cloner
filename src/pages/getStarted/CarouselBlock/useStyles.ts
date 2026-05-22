import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      marginTop: vs(10),
      paddingHorizontal: vs(10),
    },
    newsImage: {
      width: '100%',
      height: s(180),
      borderTopLeftRadius: vs(15),
      borderTopRightRadius: vs(15),
    },
    textContainer: {
      padding: s(10),
    },
    title: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    summary: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.text,
    },
  });
};
