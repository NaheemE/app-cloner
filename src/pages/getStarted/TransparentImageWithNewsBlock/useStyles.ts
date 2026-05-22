import { StyleSheet, Dimensions } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

const { width, height } = Dimensions.get('window');

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      flexGrow: 1,
      backgroundColor: '#fff',
      position: 'relative',
    },
    contentContainer: {
      zIndex: 10,
      width: '70%',
      paddingHorizontal: s(20),
      paddingVertical: s(30),
      gap: s(10),
    },
    title: {
      fontSize: s(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#36454F',
      lineHeight: s(30),
    },
    categoryContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
    },
    categoryText: {
      fontSize: s(14),
      color: '#36454F',
      fontFamily: FONT_FAMILY.INTER_BOLD,
      textTransform: 'uppercase',
    },
    subCategoryText: {
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#888',
      textTransform: 'uppercase',
      paddingLeft: s(10),
      borderLeftWidth: s(1),
      borderLeftColor: '#ccc',
    },
    summary: {
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#333',
      marginTop: s(10),
      width: s(350),
    },
    readMoreButton: {
      backgroundColor: '#1E90FF',
      paddingHorizontal: s(16),
      paddingVertical: s(8),
      borderRadius: s(5),
      alignSelf: 'flex-start',
    },
    readMoreText: {
      color: '#fff',
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    heroImage: {
      position: 'absolute',
      top: s(-40),
      right: s(10),
      width: width * 0.6,
      height: height * 0.4,
      zIndex: -1,
      resizeMode: 'contain',
    },
    backgroundImage: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: width,
      height: height,
      zIndex: -2,
      opacity: s(0.2),
    },
  });
};
