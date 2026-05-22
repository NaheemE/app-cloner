import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      marginVertical: vs(10),
      alignItems: 'center',
      paddingHorizontal: vs(10),
    },
    newsImage: {
      width: '100%',
      height: s(200),
      borderRadius: vs(20),
    },
    textContainer: {
      padding: s(10),
    },
    title: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    numberBadgeWrapper: {
      backgroundColor: '#FFD600',
      height: vs(30),
      width: vs(30),
      borderRadius: vs(20),
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'flex-start',
    },
    seperator: {
      width: '100%',
      backgroundColor: colors.border,
      height: vs(1),
    },
    bottomContainer: {
      marginLeft: vs(10),
      flex: 1,
      justifyContent: 'flex-end',
    },
  });
};
