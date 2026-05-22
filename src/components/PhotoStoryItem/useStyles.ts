import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    imgContainer: {
      width: '90%',
      alignSelf: 'center',
      marginBottom: s(20),
    },
    img: {
      height: s(200),
      width: '100%',
      borderRadius: s(8),
    },
    photoNumber: {
      backgroundColor: 'red',
      paddingHorizontal: vs(10),
      borderRadius: vs(5),
      width: vs(75),
      position: 'absolute',
      bottom: '3%',
      right: '2%',
      paddingVertical: vs(5),
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    numText: {
      color: 'white',
      marginLeft: vs(5),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    caption: {
      marginTop: s(8),
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    photographerInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: s(5),
    },
    photographerSublock: {
      flexDirection: 'row',
    },
    profileImg: {
      height: s(20),
      width: s(20),
      borderRadius: s(20),
      marginHorizontal: s(5),
    },
  });
};
