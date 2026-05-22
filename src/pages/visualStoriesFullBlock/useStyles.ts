import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },
    container: {
      flex: 1,
    },
    loadContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    title: {
      fontSize: vs(27),
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      marginVertical: vs(8),
      alignSelf: 'center',
    },
    closeComponentContainer: {
      flexDirection: 'row',
      gap: vs(10),
      justifyContent: 'space-between',
      width: '100%',
      zIndex: 9999,
      paddingTop: vs(10),
      marginTop: vs(15),
    },
    backButton: {
      marginLeft: vs(-18),
    },
    storyUserContainer: {
      flexDirection: 'column',
      width: '100%',
      height: 'auto',
    },
    footer: {
      paddingHorizontal: s(10),
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    footerTitle: {
      color: 'white',
      fontSize: s(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginBottom: s(5),
    },
    footerCaption: {
      color: 'white',
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    footerDate: {
      color: 'white',
      fontSize: s(12),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginVertical: s(5),
    },
    textStyle: {
      fontSize: vs(14),
      marginTop: 5,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    contentCenter: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    noStoriesText: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
  });
};
