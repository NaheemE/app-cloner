import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: s(20),
      paddingTop: s(10),
    },
    scrollContainer: {
      flexGrow: 1,
      marginTop: s(15),
      paddingBottom: s(85),
    },
    mainTitle: {
      fontSize: s(18),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      flex: 1,
      marginRight: s(10),
    },
    publishedText: {
      marginLeft: s(20),
      fontSize: s(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    categoryContainer: {
      flexDirection: 'row',
      paddingHorizontal: s(20),
      paddingTop: s(10),
    },
    vLine: {
      height: '100%',
      width: s(1),
      marginHorizontal: s(5),
    },
  });
};
