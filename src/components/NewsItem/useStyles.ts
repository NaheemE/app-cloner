import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    newsItem: {
      flexDirection: 'row',
      marginTop: vs(10),
      borderRadius: s(8),
      gap: vs(10),
      overflow: 'hidden',
    },
    image: {
      width: s(90),
      height: s(60),
      borderRadius: s(8),
    },
    textContainer: {
      flex: 1,
      justifyContent: 'space-between',
    },
    title: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    itemSummary: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(12),
      marginTop: vs(5),
    },
    meta: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    timestamp: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    socialButtonsContainer: {
      flexDirection: 'row',
    },
    bookmarkButton: {
      padding: vs(5),
      borderRadius: s(5),
    },
    shareButton: {
      paddingVertical: s(5),
      paddingHorizontal: vs(10),
      borderRadius: s(5),
    },
  });
};
