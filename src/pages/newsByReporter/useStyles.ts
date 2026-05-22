import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    main: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      flex: 1,
      minHeight: s(585),
      backgroundColor: colors.background,
    },
    scrollContainer: { flex: 1 },
  });
};
