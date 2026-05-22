import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = (inverted: boolean) => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      width: '98%',
      backgroundColor: inverted ? colors.border : colors.primaryBlue,
      borderRadius: vs(10),
      paddingHorizontal: vs(10),
      paddingVertical: vs(15),
      alignSelf: 'center',
      alignItems: 'center',
      height: inverted ? vs(310) : vs(350),
    },
    title: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(16),
      color: inverted ? colors.text : colors.invertedText,
      textAlign: 'center',
      paddingTop: inverted ? vs(28) : 0,
      paddingHorizontal: vs(2),
    },
    img: {
      height: vs(70),
      width: vs(70),
      borderRadius: vs(35),
    },
    seperator: {
      width: '100%',
      height: vs(0.7),
      backgroundColor: colors.subCategory,
      marginVertical: vs(10),
    },
    quotesWrapper: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(10),
    },
    summary: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(15),
      color: inverted ? colors.text : colors.invertedText,
      textAlign: 'center',
      lineHeight: vs(20),
    },
    imgWrapper: {
      borderWidth: vs(2),
      borderColor: colors.primaryBlue,
      borderRadius: vs(40),
      padding: vs(2),
      position: 'absolute',
      top: '-15%',
    },
  });
};
