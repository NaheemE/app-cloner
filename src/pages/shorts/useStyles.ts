import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    scrollStyle: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
      backgroundColor: '#fff',
    },
    gridContainer: {
      // alignItems: 'center',
      paddingBottom: vs(100),
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: vs(27),
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      marginTop: vs(10),
      alignSelf: 'center',
      color: '#0087CD',
    },
    contentCenter: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    noShortsText: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    columnWrapper: {
      paddingHorizontal: vs(10),
    },
  });
};
