import { StyleSheet, Dimensions } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      marginTop: vs(10),
      paddingBottom:vs(20)
    },
    title: {
      fontSize: vs(18),
      color: '#FF2C2C',
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginLeft: vs(10),
    },
    titleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    cardContainer: {
      width: width - 21,
      backgroundColor: '#f1f1f1',
      overflow: 'hidden',
      marginHorizontal: vs(10),
      padding: vs(10),
      height: vs(200),
      borderRadius: vs(10),
      borderTopWidth: 2,
      marginTop: vs(30),
    },
    cardImg: {
      height: vs(70),
      width: vs(70),
      borderRadius: vs(40),
      position: 'absolute',
      right: vs(50),
      top: 1,
      zIndex: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    Img: {
      height: vs(45),
      width: vs(45),
      resizeMode: 'cover',
    },
    cardTitle: {
      fontSize: vs(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#36454F',
      marginVertical: vs(10),
      marginLeft: vs(5),
    },
    pointsContainer: {
      flexDirection: 'row',
      width: '93%',
      marginBottom: vs(5),
    },
    symbolText: {
      color: '#FF2C2C',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    verticalCardContainer: {
      justifyContent: 'center',
      marginLeft: vs(10),
    },
    verticalCardText: {
      fontSize: vs(18),
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
  });
};
