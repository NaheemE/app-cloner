import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      height: s(300),
    },
    pdfContainer: {
      height: '100%',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
    },
    foreground: {
      justifyContent: 'flex-end',
      alignItems: 'center',
      flex: 1,
    },
    pdfBtn: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      height: '20%',
    },
    viewText: {
      color: 'white',
      fontSize: s(18),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
  });
};
