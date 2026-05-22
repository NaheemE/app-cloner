import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    main: {
      flex: 1,
    },
    top: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: vs(15),
      marginBottom: vs(15),
      gap: vs(10),
    },
    topContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      marginBottom: s(20),
    },
    img: {
      width: s(200),
      height: s(50),
      resizeMode: 'contain',
    },
    header: {
      fontSize: vs(20),
      color: 'black',
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      textAlign: 'center',
    },
    subHeader: {
      color: '#7E7E7E',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    tabsContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
    },
    tab: {
      paddingVertical: vs(7),
      paddingHorizontal: vs(20),
      borderBottomWidth: 2,
      borderBottomColor: 'rgb(229, 231, 235)',
    },
    tabText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
    },
    container: {
      // width: '90%',
      alignSelf: 'center',
    },
    skipText: {
      textDecorationLine: 'underline',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    block: {
      flex: 1,
      height: vs(8),
    },
    activeTab: {
      // backgroundColor: '#202630',
      borderBottomWidth: 2,
      borderBottomColor: 'rgb(59, 130, 246)',
    },
    activeTabText: {
      color: 'rgb(59, 130, 246)',
    },
    welcomeBackContainer: {
      marginTop: vs(30),
    },
    contentContainerStyle: {
      paddingHorizontal: vs(30),
    },
  });
};
