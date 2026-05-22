import { StyleSheet } from 'react-native';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = (color?: string) => {
  return StyleSheet.create({
    shareButtonContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: -15,
    },
    shareText: {
      color: color,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
  });
};
