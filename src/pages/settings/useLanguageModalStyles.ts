import { StyleSheet } from 'react-native';
import { FONT_FAMILY } from '@src/constants';
import { isIOS, s, vs } from '@src/utils';

export const useStyles = () => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    container: {
      borderTopRightRadius: s(24),
      borderTopLeftRadius: s(24),
      paddingBottom: isIOS ? s(40) : s(24),
      paddingTop: s(24),
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: s(24),
      marginBottom: s(20),
    },
    title: {
      fontSize: s(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    listContainer: {
      paddingHorizontal: s(16),
    },
    optionButton: {
      paddingVertical: s(16),
      paddingHorizontal: s(16),
      borderRadius: s(12),
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: s(8),
    },
    selectedOption: {},
    labelContainer: {
      gap: vs(4),
    },
    optionText: {
      fontSize: s(16),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    nativeText: {
      fontSize: s(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    radioOuter: {
      width: s(22),
      height: s(22),
      borderRadius: s(11),
      borderWidth: s(2),
      justifyContent: 'center',
      alignItems: 'center',
    },
    radioInner: {
      width: s(12),
      height: s(12),
      borderRadius: s(6),
    },
  });
};
