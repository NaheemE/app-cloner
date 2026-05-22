import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme, isIOS } from '@src/utils';

const { width } = Dimensions.get('window');

export const useStyles = (fromLink: boolean) => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    paragraph: {
      fontSize: vs(16),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    bold: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontWeight: isIOS && fromLink ? undefined : 'bold',
    },
    italic: {
      fontStyle: 'italic',
      fontFamily: isIOS ? 'Helvetica' : undefined,
    },
    underline: {
      textDecorationLine: 'underline',
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    strikethrough: {
      textDecorationLine: 'line-through',
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    code: {
      fontFamily: 'monospace',
      backgroundColor: '#f0f0f0',
      paddingHorizontal: 4,
      borderRadius: 4,
    },
    heading: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    listItem: {
      marginVertical: 4,
      fontSize: 16,
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    link: {
      textDecorationLine: 'underline',
      maxWidth: s(350),
      color: colors.background,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
    },
    scrollContainer: {
      marginVertical: 10,
    },
    table: {
      borderWidth: 1,
      borderColor: '#ccc',
      backgroundColor: '#fff',
    },
    row: {
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderColor: '#ccc',
    },
    cell: {
      justifyContent: 'center',
      alignItems: 'center',
      padding: 8,
      borderRightWidth: 1,
      borderColor: '#ccc',
    },
    cellText: {
      fontSize: 14,
      textAlign: 'center',
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    headerCellText: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    container: {
      width: '100%',
      alignSelf: 'center',
    },
    caption: {
      fontSize: 14,
      color: '#959595',
      paddingHorizontal: 16,
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    captionTop: {
      marginBottom: 4,
      textAlign: 'left',
    },
    captionBottom: {
      marginTop: 4,
      textAlign: 'left',
    },
    imageContainer: {
      borderRadius: 8,
      overflow: 'hidden',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: vs(10),
    },
    listContainer: {
      paddingLeft: 16,
    },
    orderedListContainer: {
      paddingLeft: 16,
    },
    listItem1: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 4,
    },
    bullet: {
      fontSize: 16,
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      marginRight: 8,
      color: colors.text,
      marginTop: 5,
    },
    listNumber: {
      fontSize: 16,
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      marginRight: 8,
      color: colors.text,
      marginTop: 5,
    },
    blockquoteContainer: {
      padding: 10,
      borderRadius: 5,
      marginVertical: s(30),
    },
    blockquoteText: {
      fontSize: 14,
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: '#555',
      fontStyle: 'italic',
    },
    hLine: {
      height: s(1),
      backgroundColor: '#ccc',
      marginVertical: s(16),
    },
    quoteInnerContainer: {
      backgroundColor: 'red',
      alignSelf: 'flex-start',
      padding: 10,
      borderRadius: 30,
      marginTop: s(-30),
    },
    quoteIcon: {
      height: 30,
      width: 30,
    },
    image: {
      width: '100%',
      height: '100%',
      borderRadius: 10,
    },
    inlineImage: {
      height: s(190),
      width: width - s(60),
      borderRadius: s(10),
      alignSelf: 'center',
      marginVertical: s(10),
    },
    checkbox: {
      marginRight: vs(7),
      marginTop: vs(8),
      borderRadius: vs(3),
      borderWidth: 1,
    },
    superScript: {
      fontSize: vs(10),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.text,
    },
  });
};
