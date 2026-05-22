import { StyleSheet } from 'react-native';
import { vs, s } from '@src/utils/scale';

export const useStyles = (isDarkMode: boolean) => {
  const iconColor = isDarkMode ? '#000' : '#fff';
  const dotsColor = !isDarkMode ? '#000' : '#fff';
  const containerBackgroundColor = isDarkMode ? '#fff' : '#585858';

  const styles = StyleSheet.create({
    socialLinks: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(12),
    },
    socialIconContainer: {
      borderRadius: vs(6),
      width: s(30),
      height: s(30),
      backgroundColor: containerBackgroundColor,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  return { styles, iconColor, dotsColor };
};
