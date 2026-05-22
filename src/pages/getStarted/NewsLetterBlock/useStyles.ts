import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    main: {
      flex: 1,
      marginVertical: s(30),
      backgroundColor: '#EBEEF3',
      paddingVertical: s(20),
      alignItems: 'center',
    },
    txt: {
      fontSize: s(45),
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    inputContainer: {
      borderWidth: 1,
      width: '90%',
      marginVertical: s(30),
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderRadius: s(5),
      paddingLeft: s(10),
    },
    btn: {
      backgroundColor: '#262626',
      alignItems: 'center',
      justifyContent: 'center',
      width: '20%',
    },
    modalBg: {
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },
    modalContainer: {
      backgroundColor: 'white',
      width: '90%',
      padding: s(15),
      borderRadius: s(10),
    },
    header: {
      color: 'black',
      alignSelf: 'center',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(17),
      marginBottom: s(15),
      textDecorationLine: 'underline',
    },
    btnContainer: {
      marginTop: s(10),
      flexDirection: 'row-reverse',
    },
    confirmBtn: {
      backgroundColor: '#2563EB',
      padding: s(10),
      borderRadius: s(5),
      marginRight: s(10),
    },
    cancelBtn: {
      borderWidth: s(1),
      alignItems: 'center',
      justifyContent: 'center',
      padding: s(10),
      borderRadius: s(5),
      marginRight: s(10),
    },
    errMsg: {
      fontSize: s(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: 'red',
      alignSelf: 'flex-start',
      marginTop: s(-25),
      marginLeft: s(20),
    },
    subscribeText: {
      color: 'black',
      paddingHorizontal: s(5),
    },
    textWhite: {
      color: '#ffff',
    },
  });
};
