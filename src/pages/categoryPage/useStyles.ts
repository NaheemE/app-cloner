import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: vs(10),
      borderBottomWidth: vs(1),
      borderBottomColor: colors.border,
    },
    headerContent: {
      flexDirection: 'row',
      padding: vs(10),
    },
    icon: {
      marginTop: vs(3),
    },
    title: {
      fontSize: vs(21),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      alignSelf: 'center',
      color: '#3CB128',
      marginLeft: s(10),
    },
  });
};
