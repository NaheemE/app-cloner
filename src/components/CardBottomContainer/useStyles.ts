import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = (category: string | undefined) => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: s(10),
    },
    time: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: category ? colors.primaryBlue : '#AEAEAE',
    },
    iconContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(15),
      marginRight: s(20),
    },
  });
};
