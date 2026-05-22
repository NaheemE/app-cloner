import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: s(10),
      marginVertical: s(10),
    },
    card: {
      flex: 1,
      borderRadius: s(8),
      overflow: 'hidden',
      marginHorizontal: s(8),
    },
    textContainer: {
      backgroundColor: '#EBEEF3',
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: s(20),
      borderRadius: s(8),
      paddingHorizontal: s(25),
    },
    subCategoryText: {
      fontSize: s(16),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textAlign: 'center',
      color: '#36454F',
      textTransform: 'uppercase',
    },
  });
};
