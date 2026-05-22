import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    cardContainer: {
      width: s(180),
    },
    imgStyle: {
      width: '100%',
      height: s(118), // Maintaining previous height preference or adapting
    },
    bannerContainer: {
      marginTop: s(12),
      marginHorizontal: s(12),
      overflow: 'hidden',
      borderRadius: vs(15),
    },
    bannerImage: {
      justifyContent: 'flex-end',
      width: '100%',
      height: vs(210),
      resizeMode: 'cover',
    },
    overlay: {
      ...StyleSheet.absoluteFill,
      backgroundColor: 'rgba(0,0,0,0.35)',
      borderRadius: s(15),
    },
    bannerTitle: {
      color: '#fff',
      fontSize: s(19),
      padding: s(12),
      zIndex: 2,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
  });
};
