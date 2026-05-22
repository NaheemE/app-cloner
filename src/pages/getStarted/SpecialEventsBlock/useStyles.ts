import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: s(10),
    },
  });
};
