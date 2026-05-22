import { StyleSheet } from 'react-native';
import { s, vs } from '@utils/scale';
import { FONT_FAMILY } from '@constants/index';

export const useStyles = (isPhotoStoryIOS?: boolean) => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: '#000',
      borderRadius: s(30),
      padding: vs(8),
      marginHorizontal: vs(30),
      position: 'absolute',
      bottom: isPhotoStoryIOS ? vs(40) : vs(15),
      left: vs(5),
      right: vs(10),
      justifyContent: 'space-between',
    },
    menuItem: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeButton: {
      backgroundColor: 'hsla(0,0%,100%,.3)',
      paddingVertical: vs(5),
      borderRadius: vs(25),
      flexDirection: 'row',
      alignItems: 'center',
    },
    inactiveButton: {
      paddingHorizontal: vs(10),
      paddingVertical: vs(5),
      borderRadius: vs(20),
      flexDirection: 'row',
      alignItems: 'center',
    },
    activeText: {
      color: '#fff',
      fontSize: vs(14),
      marginLeft: vs(5),
      lineHeight: vs(24),
      marginTop: vs(2),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
  });
};
