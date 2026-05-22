import { StyleSheet, Dimensions } from 'react-native';
import { vs } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    slideWrapper: {
      width: width - vs(20),
      height: vs(200),
      marginHorizontal: vs(10),
      borderRadius: vs(20),
      overflow: 'hidden',
    },
    swiperItem: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    sliderTitle: {
      position: 'absolute',
      bottom: vs(20),
      left: vs(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(20),
      color: '#fff',
    },
    imgContainer: {
      padding: vs(10),
    },
    storiesContainer: {
      padding: vs(10),
      paddingBottom: 0,
    },
    paginationStyleItem: {
      width: vs(20),
      height: vs(5),
      borderRadius: 0,
    },
    imgstyle: {
      height: vs(200),
      width: width - vs(20),
      borderRadius: vs(20),
    },
  });
};
