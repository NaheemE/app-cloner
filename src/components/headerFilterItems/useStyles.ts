import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export const useTopFilterStyles = () => {
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
    },
    itemText: {
      color: '#ffffff',
      fontSize: vs(12),
      alignSelf: 'center',
      lineHeight: vs(20),
      textTransform: 'uppercase',
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    flatList: {
      backgroundColor: '#000',
      // marginVertical: vs(10),
    },
    contentContainer: {
      paddingVertical: vs(15),
      paddingHorizontal: vs(16),
      gap: vs(16),
    },
  });
};

export const useBottomFilterStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    SecondaryTopBarWrapper: {
      borderBottomWidth: vs(1),
      flexDirection: 'row',
      alignItems: 'center',
      padding: vs(10),
      borderBottomColor: colors.border,
    },
    secondaryTitle: {
      color: colors.primaryBlue,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
      textTransform: 'uppercase',
    },
    divider: {
      height: '100%',
      width: vs(1),
      backgroundColor: colors.border,
      marginRight: vs(10),
    },
    linkText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(13),
      color: colors.text,
    },
  });
};
