import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    itemContainer: {
      backgroundColor: colors.background,
      overflow: 'hidden',
      paddingHorizontal: vs(10),
      paddingVertical: vs(12),
      flexDirection: 'row',
      alignItems: 'center',
    },
    imageStyle: {
      height: s(95),
      width: s(130),
      borderRadius: s(10),
      resizeMode: 'cover',
    },
    titleText: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(15),
      color: colors.text,
    },
    leftDiv: {
      marginLeft: s(12),
      flex: 1,
      paddingLeft: s(4),
      gap: s(12),
    },
  });
};
