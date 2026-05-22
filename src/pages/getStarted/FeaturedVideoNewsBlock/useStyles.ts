import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';

export const useStyles = () => {
  return StyleSheet.create({
    container: {
      width: '100%',
      padding: s(10),
    },
    bulletPoint: {
      fontSize: vs(7),
      marginRight: vs(10),
      marginLeft: vs(10),
      color: 'black',
      paddingTop: vs(5),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    flatlistItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: vs(10),
      width: '99%',
    },
    itemTitle: {
      color: 'black',
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      flex: 1,
    },
    watchMoreText: {
      marginLeft: vs(10),
      marginVertical: vs(20),
      color: '#000',
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    img: {
      width: '100%',
      height: vs(200),
      borderRadius: 10,
    },
    titleText: {
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: '#000',
      marginLeft: vs(10),
      marginTop: vs(10),
    },
    summaryText: {
      color: 'black',
      marginLeft: vs(10),
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    categoryText: {
      color: 'black',
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    verticalLine: {
      width: vs(1),
      height: '100%',
      backgroundColor: 'black',
      marginHorizontal: vs(10),
    },
    subCategoryText: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
  });
};
