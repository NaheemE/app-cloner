import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { isIOS } from '@src/utils';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#000',
    },
    flatListContent: {
      flexGrow: 1,
    },
    newsBlock: {
      flex: 1,
      backgroundColor: '#000',
    },
    overlay: {
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      position: 'absolute',
      justifyContent: 'center',
      alignItems: 'center',
      top: 0,
    },
    playButton: {
      width: s(50),
      height: s(50),
      backgroundColor: 'rgba(255, 255, 255, 0.7)',
      borderRadius: s(25),
    },
    backButton: {
      width: '100%',
      position: 'absolute',
      top: isIOS ? vs(50) : vs(35),
      padding: vs(10),
    },
    titleContainer: {
      width: '100%',
      position: 'absolute',
      bottom: isIOS ? vs(40) : vs(5),
      padding: vs(10),
    },
    titleText: {
      color: '#fff',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      width: s(320),
      textShadowColor: 'rgba(0, 0, 0, 0.75)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    },
    actionsContainer: {
      position: 'absolute',
      bottom: isIOS ? vs(100) : vs(20),
      right: isIOS ? vs(20) : vs(10),
    },
    likeCount: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#fff',
      alignSelf: 'center',
      marginLeft: vs(10),
      marginBottom: vs(20),
      textShadowColor: 'rgba(0, 0, 0, 0.75)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    },
    shareText: {
      color: '#fff',
      alignSelf: 'center',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginLeft: vs(10),
      textShadowColor: 'rgba(0, 0, 0, 0.75)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    },
    progressBarContainer: {
      position: 'absolute',
      bottom: isIOS ? vs(35) : vs(0),
      left: 0,
      right: 0,
      height: 3,
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    progressBar: {
      height: '100%',
      backgroundColor: '#ff0000',
    },
    emptyContainer: {
      width: SCREEN_WIDTH,
      height: SCREEN_HEIGHT,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'black',
    },
    loader: {
      position: 'absolute',
    },
    backIcon: {
      marginLeft: vs(10),
    },
    likeIcon: {
      marginLeft: vs(10),
    },
    shareIcon: {
      marginLeft: vs(10),
    },
  });
};
