import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    newsBlock: {
      flex: 1,
      overflow: 'hidden',
      borderRadius: s(10),
      margin: vs(10),
    },
    playIconContainer: {
      height: vs(30),
      width: vs(30),
      alignSelf: 'flex-end',
      backgroundColor: '#FF006B',
      borderRadius: vs(15),
      justifyContent: 'center',
      alignItems: 'center',
      paddingLeft: vs(2),
      paddingBottom: vs(2),
    },
    thumbnail: {
      width: '100%',
      height: s(280),
      borderRadius: s(10),
    },
    overlay: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: vs(15),
      borderRadius: s(5),
      width: '100%',
      height: s(280),
      justifyContent: 'space-between',
    },
    playButton: {
      height: s(30),
      width: s(30),
      alignSelf: 'flex-end',
    },
    featuredTitle: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: '#fff',
    },
  });
};
