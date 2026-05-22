import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { isIOS } from '@src/utils';

export const useStyles = () => {
  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },
    container: {
      margin: vs(5),
    },
    photographerInfo: {
      height: vs(250),
      backgroundColor: '#FF7A00',
      borderRadius: vs(10),
      alignItems: 'center',
      marginHorizontal: vs(10),
      marginTop: vs(10),
      justifyContent: 'center',
      marginBottom: vs(20),
    },
    header: {
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      fontSize: vs(25),
      color: '#0087CD',
      alignSelf: 'center',
    },
    profileImg: {
      height: vs(80),
      width: vs(80),
      borderRadius: vs(50),
      marginBottom: vs(5),
    },
    countContainer: {
      backgroundColor: 'black',
      borderRadius: vs(20),
      paddingHorizontal: vs(10),
      paddingVertical: vs(5),
      marginTop: vs(10),
    },
    footer: {
      paddingHorizontal: vs(10),
      paddingBottom: vs(isIOS ? 30 : 10),
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    title: {
      color: 'white',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    caption: {
      marginTop: vs(8),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    imgContainer: {
      width: '90%',
      alignSelf: 'center',
      marginBottom: vs(20),
    },
    img: {
      height: vs(200),
      width: '100%',
      borderRadius: vs(8),
    },
    verticalTxtContainer: {
      backgroundColor: '#FF7A00',
      transform: [{ rotate: '-90deg' }],
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: vs(0),
      left: -vs(15),
      width: vs(120),
      height: vs(30),
    },
    headerContainer: {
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
      alignItems: 'center',
      marginRight: vs(10),
    },
    photographerName: {
      color: 'white',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(20),
    },
    verticalText: {
      fontSize: vs(14),
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      textTransform: 'uppercase',
    },
    PhotographerNameText: {
      fontSize: vs(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#36454F',
      marginBottom: vs(5),
    },
    photographerText: {
      fontSize: vs(16),
      color: '#36454F',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    countText: {
      fontSize: vs(13),
      color: 'white',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    loadMoreContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: vs(16),
    },
    photoItemContainer: {
      marginTop: vs(45),
    },
  });
};
