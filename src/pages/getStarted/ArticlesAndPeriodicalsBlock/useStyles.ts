import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    main: {
      backgroundColor: '#000',
      paddingBottom: vs(20),
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: vs(15),
    },
    cardWrapper: {
      width: width,
      alignItems: 'center',
      paddingHorizontal: vs(10),
    },
    cardContainer: {
      backgroundColor: colors.card,
      borderRadius: s(10),
      padding: s(20),
      width: '100%',
      marginTop: s(40),
      alignItems: 'center',
      paddingTop: s(50),
      height: width * 0.7,
    },
    cardImg: {
      height: s(80),
      width: s(80),
      borderRadius: s(40),
      position: 'absolute',
      top: 0,
      zIndex: 1,
      borderWidth: 2,
      borderColor: '#0087CD',
    },
    cardName: {
      color: colors.text,
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      textAlign: 'center',
      marginTop: vs(5),
    },
    positionText: {
      color: '#888',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      textAlign: 'center',
      marginTop: vs(2),
    },
    line: {
      height: 1,
      backgroundColor: '#E5E5E5',
      width: '100%',
      marginVertical: vs(10),
    },
    quoteIcon: {
      height: s(20),
      width: s(20),
      marginBottom: vs(5),
      tintColor: '#0087CD',
    },
    quotesText: {
      color: colors.text,
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      textAlign: 'center',
      lineHeight: vs(18),
    },
  });
};
