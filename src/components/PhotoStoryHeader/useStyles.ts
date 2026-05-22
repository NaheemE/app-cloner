import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    topHeaderContainer: {
      paddingTop: vs(40),
      paddingHorizontal: vs(5),
    },
    headerTop: {
      borderLeftWidth: 2,
      borderColor: 'white',
      paddingLeft: vs(10),
      marginTop: vs(10),
      marginLeft: vs(5),
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginRight: vs(10),
    },
    photographerName: {
      color: 'white',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(16),
      flex: 1,
    },
    headerBottom: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    morePhotos: {
      backgroundColor: '#343434',
      borderRadius: vs(5),
      width: vs(130),
      paddingVertical: vs(10),
      alignItems: 'center',
      marginTop: vs(10),
      marginLeft: vs(10),
    },
    morePhotosText: {
      color: '#eee',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    hideShowBtn: {
      color: 'white',
      marginRight: vs(10),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
  });
};
