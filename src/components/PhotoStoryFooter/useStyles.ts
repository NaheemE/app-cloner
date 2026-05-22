import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    footer: {
      paddingHorizontal: vs(10),
      backgroundColor: 'rgba(24, 21, 21, 0.5)',
    },
    title: {
      color: 'white',
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    shareBtnContainer: {
      flexDirection: 'row',
      marginVertical: vs(10),
      justifyContent: 'center',
    },
    iconContainer: {
      width: vs(30),
      borderRadius: vs(30),
      height: vs(30),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: vs(10),
    },
    xStyle: {
      backgroundColor: '#000',
      borderWidth: 0.5,
      borderColor: 'white',
    },
  });
};
