import { Dimensions, StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { width, height } = Dimensions.get('window');
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(7),
    },
    dot: {
      height: vs(20),
      width: vs(20),
      backgroundColor: '#e74d52',
      borderRadius: vs(20),
    },
    title: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(17),
      color: colors.text,
    },
    line: {
      height: vs(1),
      width: width * 0.1,
      backgroundColor: colors.text,
    },
    img: {
      height: vs(220),
      width: '100%',
      borderRadius: vs(10),
      resizeMode: 'cover',
      marginBottom: vs(15),
      marginTop: vs(10),
    },
    badgeWrapper: {
      borderRadius: vs(5),
      backgroundColor: colors.primary,
      paddingHorizontal: vs(10),
      paddingVertical: vs(7),
      alignSelf: 'flex-start',
    },
    badgeTitle: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(14),
      color: colors.invertedText,
    },
    featuredTitle: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(16),
      color: colors.text,
      marginTop: vs(10),
      marginHorizontal: vs(5),
    },
    summary: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(14),
      color: colors.summary,
      marginTop: vs(5),
      marginHorizontal: vs(5),
      lineHeight: vs(18),
    },
    date: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(13),
      color: colors.summary,
      marginHorizontal: vs(5),
    },
    readMoreWrapper: {
      width: width * 0.35,
      height: height * 0.045,
      borderWidth: 2,
      borderColor: colors.border,
      borderRadius: vs(5),
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: vs(10),
      flexDirection: 'row',
    },
    gridWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: vs(15),
    },
  });
};
