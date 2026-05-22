import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: vs(20),
      marginBottom: vs(10),
    },
    titleText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.primaryBlue,
      fontSize: vs(15),
    },
    newsImage: {
      width: '100%',
      height: vs(200),
      borderRadius: vs(20),
    },
    textContainer: {
      paddingTop: vs(8),
      paddingHorizontal: vs(5),
    },
    title: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    subText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.summary,
      marginBottom: vs(15),
      paddingHorizontal: vs(5),
    },
    subCategoriesText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.summary,
    },
    categoriesBtn: {
      backgroundColor: colors.border,
      paddingHorizontal: vs(10),
      paddingVertical: vs(2),
      borderRadius: vs(20),
    },
  });
};
