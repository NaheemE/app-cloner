import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    mainTitle: {
      fontSize: s(20),
      color: '#0087CD',
      alignSelf: 'center',
      paddingTop: s(10),
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
    },
    storiesContainer: {
      paddingVertical: s(20),
    },
    img: {
      height: s(200),
      width: '100%',
      borderRadius: s(10),
    },
    title: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(17),
      paddingTop: s(5),
      paddingLeft: s(5),
    },
    hLine: {
      height: '100%',
      backgroundColor: colors.border,
      width: s(1),
      marginHorizontal: s(10),
    },
    categoryContainer: {
      flexDirection: 'row',
      paddingLeft: s(5),
    },
    listContainer: {
      width: '95%',
      alignSelf: 'center',
    },
    loadMoreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: s(16),
    },
    leftTextStyle: {
      color: colors.category,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    rightTextStyle: {
      color: colors.subCategory,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
