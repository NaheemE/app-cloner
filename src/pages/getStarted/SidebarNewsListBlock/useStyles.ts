import { StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    articleNumberContainer: {
      position: 'absolute',
      bottom: s(0),
      left: s(10),
      backgroundColor: '#FFE600',
      borderRadius: s(30),
      minWidth: s(45),
      padding: 5,
    },
    articleNumber: {
      fontSize: s(25),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: '#333',
      alignSelf: 'center',
    },
    cardContainer: {
      width: vs(189),
      borderRadius: vs(15),
      overflow: 'hidden',
      marginBottom: vs(15),
      marginHorizontal: vs(5),
      // elevation: 1,
      backgroundColor: colors.card,
    },
    img: {
      height: s(171),
      width: vs(189),
      borderTopLeftRadius: vs(15),
      borderTopRightRadius: vs(15),
    },
    titleText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    textContainer: {
      padding: vs(10),
    },
  });
};
