import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      paddingHorizontal: s(20),
      paddingBottom: vs(40),
    },
    sectionHeader: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(14),
      color: '#A0A0A0', // Light grey for section headers like "General", "Alerts"
      marginTop: vs(20),
      marginBottom: vs(10),
    },
    itemContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: vs(15),
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(0,0,0,0.05)',
    },
    itemTextContainer: {
      flex: 1,
    },
    itemTitle: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontSize: vs(16),
      color: colors.text,
    },
    itemSubtitle: {
      fontFamily: FONT_FAMILY.INTER_LIGHT,
      fontSize: vs(14),
      color: '#A0A0A0',
      marginTop: vs(4),
    },
    arrowIcon: {
      marginLeft: s(10),
    },
  });
};
