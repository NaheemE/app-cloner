import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    tabContainer: {
      flexDirection: 'row',
      paddingBottom: vs(10),
      borderBottomWidth: 1,
      gap: vs(5),
      borderBottomColor: colors.border,
    },
    tab: {
      flex: 1,
      height: vs(45),
      borderRadius: vs(8),
      paddingHorizontal: 10,
      borderWidth: 2,
      alignItems: 'center',
      justifyContent: 'center',
      borderColor: colors.subCategory,
    },
    activeTab: {
      backgroundColor: '#6F6D66',
      borderWidth: 0,
    },
    tabText: {
      fontSize: vs(11),
      color: colors.text,
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textAlign: 'center',
    },
    activeTabText: {
      color: '#fff',
    },
  });
};
