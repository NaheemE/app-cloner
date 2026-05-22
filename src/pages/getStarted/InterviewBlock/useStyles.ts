import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    main: {
      flex: 1,
      marginVertical: vs(10),
    },
    imgBg: {
      width: '100%',
    },
    imgOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      paddingBottom: vs(20),
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    highlightContainer: {
      marginHorizontal: vs(20),
      flexDirection: 'row',
      alignItems: 'center',
    },
    author: {
      width: '30%',
    },
    authorImg: {
      height: s(50),
      width: s(50),
      borderRadius: vs(30),
      borderWidth: 2,
      borderColor: 'white',
    },
    authorName: {
      color: 'white',
      fontSize: s(15),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginTop: s(5),
    },
    VericalLine: {
      width: s(1),
      height: '100%',
      backgroundColor: '#AAAAAA',
      marginHorizontal: 10,
    },
    contentContainer: {
      flex: 1,
    },
    cardContainer: {
      borderRadius: vs(10),
      width: '90%',
      paddingHorizontal: vs(20),
      paddingVertical: vs(20),
    },
    horizontalLine: {
      height: s(1),
      width: '100%',
      marginVertical: vs(10),
    },
    cardMainContainer: {
      width: width,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: s(20),
    },
    intervieweContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    nameText: {
      fontSize: s(15),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    roleText: {
      color: 'black',
      fontSize: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    titleText: {
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    paginationStyle: {
      width: vs(10),
      height: vs(10),
    },
  });
};
