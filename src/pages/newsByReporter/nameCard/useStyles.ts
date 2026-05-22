import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      backgroundColor: '#F5F5F5',
      padding: s(10),
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
      marginTop: s(20),
      marginBottom: s(10),
      width: '100%',
    },
    nameTitle: {
      color: colors.text,
      fontSize: s(21),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      width: '90%',
    },
    img: {
      height: s(50),
      width: s(50),
      borderRadius: s(25),
      marginRight: s(5),
      borderColor: '#fff',
      borderWidth: 1,
    },
  });
};
