import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = (isDarkMode?: boolean) => {
  return StyleSheet.create({
    interactionContainer: {
      flexDirection: 'row',
      flex: 1,
      marginTop: vs(16),
      gap: vs(16),
    },
    bookmark: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 0.5,
      justifyContent: 'flex-end',
    },
    bookmarkText: {
      fontSize: vs(14),
      marginLeft: 4,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      lineHeight: vs(18),
    },
    likes: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 0.5,
    },
    likesText: {
      fontSize: vs(14),
      marginLeft: vs(4),
      lineHeight: vs(18),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: isDarkMode ? '#fff' : '#66676B',
    },
  });
};
