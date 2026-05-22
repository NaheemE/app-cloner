import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    gridContainer: {
      flexDirection: 'row',
      // flexWrap: 'wrap', // Removing wrap for horizontal FlatList
      // justifyContent: 'space-between',
      gap: vs(15),
    },
    newsBlock: {
      width: s(200),
    },
    thumbnail: {
      width: '100%',
      height: s(219),
      borderRadius: s(15),
    },
    overlay: {
      position: 'absolute',
      backgroundColor: 'rgba(0, 0, 0, 0.31)',
      padding: s(15),
      borderRadius: s(15),
      width: '100%',
      height: s(219),
      justifyContent: 'flex-end',
    },
    featuredTitle: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: '#fff',
    },
    img: {
      height: vs(50),
      width: vs(50),
      alignSelf: 'flex-end',
    },
    textContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(5),
    },
  });
};
