import { FONT_FAMILY } from '@src/constants';
import { vs } from '@src/utils';
import { StyleSheet } from 'react-native';

export const useStyles = () => {
  return StyleSheet.create({
    btn: {
      borderRadius: 5,
      height: vs(45),
      backgroundColor: '#0087CD',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
    },
    btnText: {
      color: 'white',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      lineHeight: vs(24),
    },
  });
};
