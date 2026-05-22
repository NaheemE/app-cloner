import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
    },
    cardContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: s(27),
      overflow: 'hidden',
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      position: 'relative',
    },
    img: {
      width: width,
      height: width * 0.56,
    },
    paginationContainer: {
      gap: s(6),
      marginTop: s(12),
      marginBottom: s(20),
      alignSelf: 'center',
    },
    dot: {
      borderRadius: s(4),
      width: s(8),
      height: s(8),
    },
    activeDot: {
      borderRadius: s(4),
      height: s(8),
    },
    titleContainer: {
      paddingLeft: s(10),
    },
    details: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: '#0000006e',
      justifyContent: 'space-between',
      padding: s(20),
    },
    categoryTimeContainer: {
      marginBottom: s(5),
      flexDirection: 'row',
      alignItems: 'center',
    },
    category: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      textTransform: 'uppercase',
      color: '#FFFFFF',
    },
    subCategory: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#AEAEAE',
      textTransform: 'uppercase',
    },
    verticalLine: {
      width: s(1),
      height: '100%',
      backgroundColor: '#FFFFFF',
      marginHorizontal: 10,
    },
    title: {
      fontSize: s(16),
      includeFontPadding: false,
      color: '#FFFFFF',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    status: {
      backgroundColor: '#fff',
      paddingHorizontal: 5,
      alignSelf: 'flex-start',
      borderRadius: s(30),
      paddingVertical: s(2),
    },
    statusText: {
      fontSize: s(10),
      color: '#000',
    },
  });
};
