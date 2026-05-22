import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    mainContainer: {
      flex: 1,
      paddingHorizontal: vs(10),
    },
    footer: {
      padding: vs(10),
      maxHeight: vs(300),
      backgroundColor: 'rgba(0,0,0,0.2)',
    },
    footerTitle: {
      color: 'white',
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginBottom: vs(5),
    },
    footerCaption: {
      color: 'white',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    userContainerStyle: {
      flexDirection: 'column',
      width: '100%',
      height: 'auto',
    },
    listTextStyle: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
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
  });
};
