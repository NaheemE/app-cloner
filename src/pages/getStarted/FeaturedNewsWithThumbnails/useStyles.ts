import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      padding: vs(10),
      backgroundColor: colors.background,
    },
    flatlistItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      width: '100%',
    },
    itemTitle: {
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(15),
      flex: 1,
    },
    img: {
      width: '100%',
      height: s(200),
      borderRadius: vs(10),
      alignSelf: 'center',
    },
    smallImage: {
      width: s(110),
      height: s(82),
      borderRadius: vs(10),
      alignSelf: 'center',
    },
    summaryText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    seperatorLine: {
      width: '100%',
      height: 1,
      marginTop: vs(10),
      backgroundColor: colors.border,
    },
    contentContainer: {
      flexDirection: 'row',
      gap: vs(12),
    },
    firstItemTitle: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
  });
};
