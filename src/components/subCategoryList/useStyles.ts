import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors, dark } = useTheme() as CustomTheme;
  return StyleSheet.create({
    horizontalList: {
      height: s(50),
      backgroundColor: dark ? '#6D6D6D' : '#f0f0f0',
    },
    horizontalListContent: {
      alignSelf: 'center',
      padding: vs(5),
      borderRadius: 30,
      marginLeft: vs(10),
      paddingVertical: vs(5),
      paddingHorizontal: vs(12),
      backgroundColor: colors.background,
    },
    itemText: {
      fontSize: vs(13),
      alignSelf: 'center',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
  });
};
