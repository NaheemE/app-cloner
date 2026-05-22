import { StyleSheet, Dimensions } from 'react-native';
import { s } from '@src/utils/scale';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      marginHorizontal: s(10),
      marginVertical: s(10),
      borderRadius: s(20),
    },
    image: {
      // minHeight: s(80),
      // maxHeight: s(700),
      width: width - s(20),
      resizeMode: 'cover',
      borderRadius: s(10),
    },
  });
};
