import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';

export const useStyles = () => {
  return StyleSheet.create({
    textInput: {
      color: '#000',
      borderWidth: s(1),
      borderRadius: s(10),
      paddingStart: s(40),
      marginHorizontal: s(20),
      backgroundColor: '#fff',
      borderColor: '#f0f0f0',
    },
    image: {
      position: 'absolute',
      left: s(30),
      marginTop: vs(16),
      width: s(25),
      height: s(25),
    },
  });
};
