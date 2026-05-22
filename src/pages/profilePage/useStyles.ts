import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';

export const useStyles = () => {
  const { colors } = useTheme();

  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      paddingTop: 20,
      paddingHorizontal: vs(20),
    },
    gradientContainer: {
      flex: 1,
      width: '100%',
    },
    profileCard: {
      elevation: 2,
      width: '100%',
      borderRadius: 8,
      overflow: 'hidden',
      marginBottom: vs(30),
    },
    detailsContainer: {
      width: '100%',
      padding: 20,
      gap: vs(15),
    },
    inputGradientContainer: {
      width: '100%',
      elevation: 2,
      borderRadius: 8,
      marginBottom: vs(40),
      shadowColor: '#000',
      shadowOpacity: 0.15,
      shadowRadius: 10,
    },
    errMsg: {
      color: '#0087CD',
      alignSelf: 'flex-start',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      marginTop: vs(-5),
    },
  });
};
