import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      padding: s(2),
      marginVertical: s(10),
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#FF0000',
      borderRadius: s(5),
      paddingHorizontal: s(8),
      paddingVertical: s(4),
      alignSelf: 'flex-start',
    },
    liveDot: {
      width: s(8),
      height: s(8),
      backgroundColor: '#FFFFFF',
      borderRadius: s(4),
      marginRight: s(8),
    },
    liveText: {
      fontSize: s(12),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: '#FFFFFF',
      textTransform: 'uppercase',
    },
    updatesContainer: {
      marginTop: s(16),
      position: 'relative',
    },
    updateCard: {
      position: 'relative',
      backgroundColor: colors.border,
      padding: s(10),
      marginBottom: s(16),
      borderWidth: s(1),
      borderColor: '#E9E9E9',
      borderRadius: s(8),
    },
    relativeTime: {
      fontSize: s(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#FF0000',
      textTransform: 'uppercase',
      marginBottom: s(4),
    },
    exactTime: {
      fontSize: s(10),
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginBottom: s(8),
      color: colors.text,
    },
    indicatorDot: {
      position: 'absolute',
      width: s(8),
      height: s(8),
      backgroundColor: '#FF0000',
      borderRadius: s(4),
      top: s(15),
      left: s(-5),
    },
  });
};
