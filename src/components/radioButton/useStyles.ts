import { StyleSheet } from 'react-native';
import { vs } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(8),
    },
    square: {
      width: vs(15),
      height: vs(15),
      borderWidth: 1,
      borderRadius: 3,
      borderColor: '#DBDBDB',
      justifyContent: 'center',
      alignItems: 'center',
    },
    selectedSquare: {
      backgroundColor: '#0275FF',
      borderColor: '#0275FF',
    },
    label: {
      marginTop: vs(1),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
  });
};
