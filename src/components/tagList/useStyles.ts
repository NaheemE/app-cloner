import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    tagsContainer: {
      marginTop: vs(12),
    },
    tagsLabel: {
      fontSize: vs(14),
      marginBottom: vs(8),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textTransform: 'uppercase',
      color: colors.text,
    },
    tagButton: {
      backgroundColor: '#FFF6DF',
      paddingHorizontal: vs(12),
      paddingVertical: vs(4),
      borderRadius: vs(16),
      marginRight: vs(8),
    },
    tagText: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: '#000',
      textTransform: 'uppercase',
    },
  });
};
