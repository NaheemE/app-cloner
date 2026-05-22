import { StyleSheet, Dimensions } from 'react-native';
import { CustomTheme, vs } from '@src/utils';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';

const { height: DEVICE_HEIGHT } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      paddingHorizontal: vs(65),
      paddingBottom: DEVICE_HEIGHT * 0.22,
      justifyContent: 'space-between',
      paddingTop: vs(32),
      alignItems: 'center',
    },
    topBlock: {
      alignItems: 'center',
      gap: vs(2),
    },
    logo: {
      aspectRatio: 179 / 55,
      height: vs(55),
    },
    title: {
      fontSize: vs(24),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: colors.text,
    },
    subtitle: {
      fontSize: vs(17),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.vLine,
    },
    options: {
      width: '100%',
      gap: vs(18),
    },
    option: {
      height: vs(52),
      borderRadius: vs(50),
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    optionActive: {
      backgroundColor: colors.primary,
    },
    optionInactive: {
      backgroundColor: colors.background,
    },
    optionText: {
      fontSize: vs(17),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.text,
    },
    optionTextActive: {
      color: colors.invertedText,
    },
    continueBtn: {
      height: vs(52),
      borderRadius: vs(50),
      backgroundColor: '#0087CD',
      marginTop: vs(12),
    },
  });
};
