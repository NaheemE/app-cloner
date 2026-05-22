import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';

export const useEmbedStyles = () => {
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      paddingVertical: 15,
    },
    webView: {
      height: s(530),
      width: s(325),
      alignSelf: 'center',
    },
  });
};

export const useUploadedVideoStyles = () => {
  return StyleSheet.create({
    videoContainer: {
      width: '100%',
      height: s(640),
      marginBottom: s(20),
      backgroundColor: '#000',
    },
    controlContainer: {
      width: '100%',
      height: s(500),
      position: 'absolute',
      justifyContent: 'flex-end',
      alignItems: 'center',
      paddingBottom: s(150),
      top: 0,
    },
    playImg: {
      width: s(50),
      height: s(50),
      backgroundColor: '#fff',
      borderRadius: s(25),
    },
  });
};
