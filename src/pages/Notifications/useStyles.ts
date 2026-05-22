import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs, ms } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants/FontFamily';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal:vs(15)
    },
    listContent: {
      paddingBottom: vs(20),
      gap:vs(10)
    },
    notificationItem: {
      padding: ms(15),
      backgroundColor: colors.card,
      borderRadius:vs(10)
    },
    dateText: {
      fontSize: ms(12),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.subCategory,
      marginBottom: vs(4),
    },
    titleText: {
      fontSize: ms(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      marginBottom: vs(4),
    },
    descriptionText: {
      fontSize: ms(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.text,
      lineHeight: ms(20),
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: vs(50),
    },
    emptyText: {
      fontSize: ms(16),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.textGray,
    },
  });
};
