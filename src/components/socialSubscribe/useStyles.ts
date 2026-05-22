import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      gap: vs(16),
      marginVertical: vs(20),
    },
    subscribeSection: {
      flexDirection: 'row',
      padding: vs(16),
      borderRadius: vs(8),
    },
    textContainer: {
      flex: 0.67,
    },
    heading: {
      fontSize: vs(16),
      color: '#fff',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    subText: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#fff',
      marginTop: vs(8),
    },
    imageContainer: {
      flex: 0.34,
      justifyContent: 'center',
      alignItems: 'center',
    },
    whatsappImage: {
      width: vs(130),
      height: vs(130),
    },
    telegramImage: {
      height: vs(110),
      width: vs(110),
    },
  });
};
