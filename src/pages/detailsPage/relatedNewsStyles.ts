import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      backgroundColor: colors.border,
      padding: s(10),
      borderRadius: s(5),
    },
    title: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(14),
      color: colors.text,
      marginBottom: 5,
    },
    newsItem: {
      flexDirection: 'row',
      marginBottom: s(10),
      borderRadius: s(8),
      overflow: 'hidden',
      alignItems: 'center',
    },
    image: {
      width: s(120),
      height: s(70),
      borderRadius: s(8),
    },
    textContainer: {
      padding: s(10),
      flex: 1,
      justifyContent: 'space-between',
    },
    Rtitle: {
      fontSize: s(13),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
  });
};
