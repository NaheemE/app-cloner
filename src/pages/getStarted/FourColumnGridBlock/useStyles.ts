import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingHorizontal: s(10),
      marginVertical: vs(12),
    },
    columnContainer: {
      marginBottom: vs(24),
    },
    sectionHeader: {
      marginBottom: vs(12),
    },
    featuredCard: {
      width: '100%',
      aspectRatio: 4 / 3,
      borderRadius: s(8),
      overflow: 'hidden',
      position: 'relative',
      backgroundColor: colors.border,
      marginBottom: vs(16),
    },
    featuredImage: {
      width: '100%',
      height: '100%',
      position: 'absolute',
      top: 0,
      left: 0,
    },
    gradientOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '70%',
      justifyContent: 'flex-end',
      padding: s(12),
    },
    featuredTitle: {
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#FFFFFF',
      lineHeight: vs(19.5),
    },
    featuredMeta: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: 'rgba(255, 255, 255, 0.9)',
      marginTop: vs(6),
    },
    listContainer: {
      gap: vs(12),
    },
    rowItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(12),
      paddingVertical: vs(8),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    rowImage: {
      width: s(96),
      height: vs(72),
      borderRadius: s(6),
      backgroundColor: colors.border,
    },
    rowTextContainer: {
      flex: 1,
      height: vs(72),
      justifyContent: 'space-between',
    },
    rowTitle: {
      fontSize: vs(13.5),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(17.5),
    },
    rowMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowDate: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.subCategory,
    },
  });
};
