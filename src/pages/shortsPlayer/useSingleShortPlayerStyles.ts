import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    video: {
      width: '100%',
      height: '100%',
    },
    progressBarContainer: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 5,
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
    progressBar: {
      height: '100%',
      backgroundColor: '#ff0000',
    },
    overlay: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      top: 0,
    },
    playIcon: {
      width: 50,
      height: 50,
      backgroundColor: '#fff',
      borderRadius: 25,
    },
    backButton: { width: '100%', position: 'absolute', top: 20, padding: 10 },
    backIcon: { marginLeft: s(10) },
    titleContainer: {
      width: '100%',
      position: 'absolute',
      bottom: 10,
      padding: 10,
    },
    title: {
      color: '#fff',
      fontSize: s(16),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      width: s(320),
    },
    actionsContainer: { position: 'absolute', bottom: 70, right: 20 },
    likeIcon: { marginLeft: s(10) },
    likeCountText: {
      color: '#fff',
      alignSelf: 'center',
      marginLeft: s(10),
      marginBottom: s(20),
    },
    shareIcon: { marginLeft: s(10) },
    shareText: { color: '#fff', alignSelf: 'center', marginLeft: s(10) },
  });
};
