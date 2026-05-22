import { StyleSheet } from 'react-native';
import { s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    main: {
      backgroundColor: '#000',
      paddingHorizontal: s(5),
      marginTop: 20,
    },
    cardContainer: {
      paddingRight: 10,
    },
    podcastItem: {
      width: s(250),
      marginBottom: 16,
      marginLeft: 10,
      padding: 5,
    },
    podcastImageContainer: {
      position: 'relative',
      marginTop: 5,
    },
    podcastImage: {
      width: '100%',
      height: 150,
      borderRadius: 12,
    },
    indexBadge: {
      position: 'absolute',
      top: -8,
      left: 24,
      width: 50,
      height: 50,
      backgroundColor: '#00FFCC',
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
    },
    indexText: {
      fontSize: s(30),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: '#000',
    },
    podcastTitle: {
      marginTop: 12,
      color: 'white',
      fontSize: s(18),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      width: '90%',
    },
    tagsContainer: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
    tagText: {
      color: 'white',
      fontSize: s(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    tagSeparator: {
      height: 16,
      width: 1,
      backgroundColor: 'white',
      marginHorizontal: 8,
    },
    listenButton: {
      marginTop: 20,
      width: '70%',
      backgroundColor: 'white',
      borderRadius: 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    listenButtonText: {
      color: 'black',
      fontSize: s(16),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
