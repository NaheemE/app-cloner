import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = (titleSize?: number) => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    cardContainer: {
      width: vs(189),
      borderRadius: vs(15),
      overflow: 'hidden',
      marginBottom: vs(15),
      backgroundColor: colors.card,
    },
    img: {
      height: s(171),
      width: vs(189),
      borderTopLeftRadius: vs(15),
      borderTopRightRadius: vs(15),
    },
    textContainer: {
      padding: vs(10),
      flex: 1,
      justifyContent: 'space-between',
    },
    titleText: {
      fontSize: titleSize || vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
  });
};
