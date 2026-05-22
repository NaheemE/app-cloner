import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = (
  noMargin?: boolean,
  titleAlign?: 'left' | 'right' | 'center' | 'space-between',
) => {
  const { colors } = useTheme() as CustomTheme;

  const titlePosition = () => {
    switch (titleAlign) {
      case 'left':
        return 'flex-start';
      case 'right':
        return 'flex-end';
      case 'center':
        return 'center';
      default:
        return 'space-between';
    }
  };

  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: titlePosition(),
      alignItems: 'center',
      marginBottom: vs(noMargin ? 0 : 10),
    },
    pressable: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    image: {
      height: vs(22),
      width: vs(22),
      borderRadius: 5,
    },
    text: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      padding: 5,
      lineHeight: vs(20),
      color: colors.text,
    },
    moreText: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.primaryBlue,
      textDecorationLine: 'underline',
    },
  });
};
