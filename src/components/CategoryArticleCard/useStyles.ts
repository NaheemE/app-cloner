import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    articleContainer: {
      paddingVertical: s(10),
    },
    image: {
      width: '100%',
      height: s(200),
      borderRadius: 10,
    },
    textContainer: {
      paddingVertical: s(10),
    },
    title: {
      fontSize: vs(22),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginBottom: s(5),
      color: colors.text,
    },
    summary: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginBottom: s(10),
      color: colors.summary,
    },
    meta: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#999',
    },
    separatorLine: {
      height: vs(1),
      backgroundColor: colors.border,
      marginVertical: vs(10),
    },
    verticalLine: {
      height: '90%',
      width: vs(1),
      marginHorizontal: vs(10),
      backgroundColor: '#999',
    },
  });
};
