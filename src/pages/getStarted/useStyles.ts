import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants/FontFamily';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    horizontalList: {
      height: s(50),
    },
    horizontalListContent: {
      alignSelf: 'center',
      padding: vs(5),
      borderRadius: 30,
      marginLeft: vs(10),
      paddingVertical: vs(5),
      paddingHorizontal: vs(12),
    },
    itemText: {
      fontSize: vs(13),
      alignSelf: 'center',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
