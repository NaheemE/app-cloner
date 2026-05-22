import { StyleSheet } from 'react-native';
import { vs } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  const styles = StyleSheet.create({
    container: {
      paddingVertical: vs(3),
      paddingHorizontal: vs(5),
      borderWidth: 1,
      borderColor: '#D9D9D9',
      borderRadius: 10,
      flexDirection: 'row',
      alignItems: 'center',
      paddingLeft: vs(14),
      gap: vs(3),
    },
    input: {
      flex: 1,
      paddingHorizontal: vs(10),
      fontSize: vs(15),
      marginTop: vs(3),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    searchButton: {
      backgroundColor: '#0087CD',
      padding: vs(10),
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    searchButtonText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
      paddingHorizontal: vs(15),
      color: '#fff',
      fontSize: vs(14),
      lineHeight: vs(27),
    },
  });
  return { styles, iconColor: colors.text };
};
