import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useChartStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      marginBottom: vs(20),
      height: vs(300),
      padding: vs(20),
    },
    pointerWrapper: {
      height: vs(25),
      width: vs(60),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.summary,
      borderRadius: vs(5),
    },
    pointText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(12),
      color: colors.invertedText,
    },
    barTooltip: {
      marginBottom: vs(2),
      backgroundColor: colors.summary,
      paddingHorizontal: vs(6),
      paddingVertical: vs(5),
      borderRadius: vs(5),
    },
  });
};

export const useTableStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    container: {
      padding: s(10),
      borderRadius: s(8),
      backgroundColor: colors.border,
      marginBottom: s(20),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: s(10),
    },
    title: {
      fontSize: s(20),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      flex: s(1),
    },
    icon: {
      width: s(40),
      height: s(40),
      resizeMode: 'contain',
    },
    tableHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: '#f00',
      padding: s(10),
      borderRadius: s(8),
      marginBottom: s(10),
    },
    headerText: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#fff',
      flex: s(1),
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: '#f9f9f9',
      padding: s(10),
      marginBottom: s(5),
      borderRadius: s(8),
    },
    cell: {
      flex: s(1),
      color: '#000',
    },
    leftAlign: {
      textAlign: 'left',
    },
    centerAlign: {
      textAlign: 'center',
    },
    truncate: {
      textAlign: 'left',
      flex: s(2),
    },
    loadMoreButton: {
      marginTop: s(10),
      alignItems: 'center',
      padding: s(10),
      backgroundColor: '#007bff',
      borderRadius: s(8),
    },
    loadMoreText: {
      color: '#fff',
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
  });
};
