import { StyleSheet } from 'react-native';
import { vs } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    container: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
    message: {
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      textAlign: 'center',
      color: colors.text,
    },
  });
};
