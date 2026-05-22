import { StyleSheet, Platform } from 'react-native';
import { s, vs } from '../../utils/scale';
import { FONT_FAMILY } from '../../constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    header: {
      alignItems: 'center',
      width: '100%',
      paddingRight: vs(10),
      paddingTop: vs(10),
    },
    headerLeft: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
    },
    logoContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: vs(2),
    },
    iconsHolder: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(10),
      marginRight: vs(10),
    },
    likes: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    // Inline styles moved
    leftContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    backIcon: {
      marginLeft: vs(10),
    },
    menuButton: {
      paddingLeft: vs(20),
    },
    chatIcon: {
      marginRight: s(10),
    },
    lngContainer: {
      flexDirection: 'row',
      marginVertical: vs(5),
      justifyContent: 'center',
      alignItems: 'center',
    },
    lngText: {
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(15),
      color: colors.text,
    },
    vLine: {
      height: '90%',
      width: vs(1),
      backgroundColor: 'lightgrey',
      marginHorizontal: vs(5),
    },
    darkModeDiv: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: vs(8),
      paddingHorizontal: vs(10),
      paddingVertical: vs(15),
    },
    darkModeText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    iconWrapper: {
      padding: vs(8),
      borderWidth: 1,
      borderRadius: 8,
    },
  });
};

export const useTitleHeaderStyles = () => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: vs(15),
      paddingHorizontal: s(15),
      borderBottomWidth: 1,
      borderBottomColor: '#f0f0f0',
      elevation: 2,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    backButton: {
      marginRight: s(15),
    },
    title: {
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(18),
    },
  });
};
