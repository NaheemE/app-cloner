import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    contentContainer: {
      paddingHorizontal: s(1),
    },
    mainContent: {
      flex: 1,
    },
    generalNewsBlock: {
      marginTop: s(10),
    },
  });
};
