import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    hLine: {
      width: '100%',
      height: vs(1),
      marginVertical: vs(20),
      backgroundColor: colors.border,
    },
  });
};
