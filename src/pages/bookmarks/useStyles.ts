import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: '100%',
      paddingBottom: vs(20),
    },
    emptyText: {
      textAlign: 'center',
      marginTop: s(20),
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#666',
    },
  });
};
