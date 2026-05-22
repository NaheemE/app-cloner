import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    mainContainer: {
      padding: 10,
      flex: 1,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    newsBlock: {
      width: s(160),
      paddingHorizontal: s(10),
      marginRight: s(10),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: s(5),
    },
    timeAgo: {
      color: '#FF0000',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
    },
    redLine: {
      flex: 1,
      height: 1,
      backgroundColor: '#FF0000',
      marginLeft: s(5),
    },
    newsTitle: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginTop: s(5),
      textAlign: 'left',
      color: colors.text,
    },
  });
};
