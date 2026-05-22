import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    cardContainer: {
      borderRadius: s(8),
      overflow: 'hidden',
      padding: s(10),
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: s(5),
      shadowOffset: { width: 0, height: s(2) },
    },
  });
};
