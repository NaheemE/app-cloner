import { StyleSheet } from 'react-native';
import { vs } from '@src/utils';

export const useStyles = () => {
  return StyleSheet.create({
    categoryContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    line: {
      height: '90%',
      width: vs(1),
      backgroundColor: '#999',
      marginHorizontal: vs(5),
    },
  });
};
