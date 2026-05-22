import { StyleSheet } from 'react-native';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { Colors, CustomTheme } from '@src/utils';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingHorizontal: vs(30),
      backgroundColor: '#1B1B1A',
      paddingVertical: vs(10),
    },
    logoWrapper: {
      flexDirection: 'row',
      marginTop: vs(10),
      marginBottom: vs(20),
      columnGap: vs(15),
      // justifyContent: 'space-between',
    },
    logoBtn: {
      borderWidth: 0.6,
      borderRadius: vs(20),
      borderColor: Colors.lightGrey,
      justifyContent: 'center',
      alignItems: 'center',
      height: vs(27),
      width: vs(27),
      backgroundColor: Colors.darkGrey,
    },
    categoriesWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      marginBottom: vs(10),
    },
    categoryText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: Colors.white,
      textTransform: 'uppercase',
      fontSize: vs(12),
      marginTop: vs(10),
    },
    bottomContainer: {
      backgroundColor: '#131311',
      paddingHorizontal: vs(10),
      alignItems: 'center',
      paddingTop: vs(15),
      paddingBottom: vs(20),
    },
    secondaryText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(11),
      color: Colors.mediumGrey,
    },
  });
};
