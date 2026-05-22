import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useAppSelector } from '@src/slice/store';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  const { isDarkMode } = useAppSelector((state) => state.theme);

  return StyleSheet.create({
    container: {
      borderWidth: vs(1),
      borderRadius: vs(5),
      marginHorizontal: vs(14),
      paddingVertical: vs(10),
      paddingBottom: vs(16),
      marginTop: vs(20),
      borderColor: colors.border,
      backgroundColor: isDarkMode ? '#3e3e3e' : '#FFF',
    },
    countContainer: {
      flexDirection: 'row',
      gap: vs(12),
      flexWrap: 'wrap',
      justifyContent: 'center',
      borderBottomWidth: 1,
      borderStyle: 'dashed',
      paddingBottom: vs(22),
      paddingHorizontal: vs(14),
      marginTop: vs(18),
      borderBottomColor: colors.border,
    },
    countContainerText: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: vs(14),
    },
    countBox: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: vs(10),
      height: vs(100),
      // paddingVertical: vs(28),
      flex: 1,
    },
    countText: {
      color: '#fff',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(20),
    },
    countTitle: {
      color: '#fff',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(16),
    },
    resultContainer: {
      borderWidth: 1,
      borderRadius: vs(8),
      marginHorizontal: vs(14),
      marginTop: vs(24),
      padding: vs(8),
      borderColor: colors.border,
    },
    resultSubContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: vs(10),
    },
    resultView: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      columnGap: vs(6),
    },
    resultViewCountText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(12),
    },
    verticalBar: {
      width: 1.5,
      height: '100%',
      marginHorizontal: vs(5),
      backgroundColor: colors.subCategory,
    },
    listItem: {
      flexDirection: 'row',
      marginHorizontal: vs(10),
      marginBottom: vs(8),
    },
    listText: {
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      marginLeft: vs(6),
      fontSize: vs(13),
      lineHeight: vs(22),
      flex: 1,
      color: colors.text,
    },
    noDataText: {
      textAlign: 'center',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      marginLeft: vs(6),
      fontSize: vs(13),
      lineHeight: vs(22),
      flex: 1,
      color: colors.text,
    },
    outerCircle: {
      borderColor: 'red',
      borderWidth: 1,
      height: vs(15),
      width: vs(15),
      borderRadius: vs(15),
      alignItems: 'center',
      justifyContent: 'center',
    },
    innerCircle: {
      height: vs(10),
      width: vs(10),
      borderRadius: vs(10),
      backgroundColor: 'red',
    },
    endDot: {
      backgroundColor: 'red',
      height: vs(6),
      width: vs(6),
      borderRadius: vs(10),
      marginRight: vs(10),
      marginTop: vs(-5),
    },
    titleLink: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: vs(17),
    },
    titleText: {
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(17),
    },
    resultTitle: {
      color: colors.text,
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    resultYear: {
      fontSize: vs(13),
    },
    partyName: {
      color: colors.subCategory,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(15),
    },
  });
};
