import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    img: {
      width: '100%',
      borderRadius: vs(15),
    },
    featuredTitle: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      paddingHorizontal: vs(5),
      marginTop: vs(5),
    },
    listWrapper: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: vs(10),
      marginTop: vs(15),
      rowGap: vs(15),
      marginLeft: vs(5),
    },
  });
};
