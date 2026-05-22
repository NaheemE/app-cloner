import { StyleSheet } from 'react-native';
import { s } from '@src/utils';
import { FONT_FAMILY } from '@src/constants/FontFamily';

export const useStyles = () => {
  return StyleSheet.create({
    loadMoreBtn: {
      paddingHorizontal: s(20),
      paddingVertical: s(8),
      borderRadius: s(5),
      borderWidth: s(1),
      borderColor: '#0087CD',
    },
    loadMoreText: {
      color: '#0087CD',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
  });
};
