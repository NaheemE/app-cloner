import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      marginVertical: vs(10),
    },
    listContainer: {
      paddingBottom: vs(10),
      alignItems: 'center',
    },
    titleContainer: {
      marginLeft: vs(10),
    },
  });
};
