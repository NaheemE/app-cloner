import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    commentSectionContainer: {
      padding: 16,
    },
    topSectionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    dropdown: {
      borderWidth: 1,
      borderRadius: s(5),
      paddingHorizontal: s(10),
      paddingVertical: s(5),
      width: s(100),
      marginLeft: s(10),
      borderColor: '#D9D9D9',
    },
    dropContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    textStyle: {
      color: colors.text,
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'capitalize',
    },
    hLine: {
      width: '100%',
      height: s(1),
      marginVertical: s(10),
      backgroundColor: colors.border,
    },
    inputContainer: {
      borderWidth: 1,
      borderColor: colors.border,
      width: '100%',
      borderRadius: s(30),
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      paddingHorizontal: s(10),
      marginTop: s(20),
    },
    postBtnContainer: {
      padding: s(10),
      backgroundColor: '#F5F6F7',
      flexDirection: 'row',
      alignItems: 'center',
    },
    postBtn: {
      paddingHorizontal: vs(20),
      paddingVertical: vs(4),
      borderRadius: vs(5),
    },
    countText: {
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: colors.text,
    },
    sortText: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    loadMoreText: {
      backgroundColor: '#4777DE',
      color: 'white',
      padding: s(10),
      textAlign: 'center',
      marginTop: s(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    inputStyle: {
      padding: 10,
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textAlignVertical: 'top',
      color: colors.text,
      flex: 0.9,
    },
    errText: {
      color: 'red',
      paddingLeft: vs(10),
      paddingTop: vs(5),
    },
    postText: {
      color: 'white',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    image: {
      height: 50,
      width: 50,
    },
    userNameContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 5,
    },
    userNameText: {
      color: '#4777DE',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(15),
    },
    replySection: {
      flexDirection: 'row',
      marginTop: 5,
    },
    replyText: {
      color: '#4267B2',
    },
    timeText: {
      marginLeft: 10,
      color: '#90949C',
    },
    commentWrapper: {
      marginLeft: s(1),
      borderLeftWidth: s(1),
      borderColor: '#D9D9D9',
      paddingLeft: s(5),
    },
    commentBodyText: {
      color: colors.text,
      maxWidth: '95%',
    },
    sendIconContainer: {
      flex: 0.1,
      alignSelf: 'flex-end',
      alignItems: 'flex-end',
      paddingBottom: s(12),
    },
  });
};
