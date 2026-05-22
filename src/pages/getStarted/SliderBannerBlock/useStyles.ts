import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      marginTop: vs(10),
      paddingHorizontal: vs(10),
      alignItems: 'center',
    },
    itemContainer: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    imageStyle: {
      width: '100%',
      height: '100%',
      resizeMode: 'contain',
    },
  });
};
