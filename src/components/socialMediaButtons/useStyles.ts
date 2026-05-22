import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';

export const useStyles = (isDarkMode: boolean) => {
  const iconColor = isDarkMode ? '#000' : '#fff';
  const containerBackgroundColor = isDarkMode ? '#fff' : '#585858';

  const styles = StyleSheet.create({
    socialLinks: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: vs(10),
      marginVertical: vs(20),
    },
    socialIconContainer: {
      borderRadius: vs(6),
      width: vs(25),
      height: vs(25),
      backgroundColor: containerBackgroundColor,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
  return { styles, iconColor };
};
