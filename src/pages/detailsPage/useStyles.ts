import { StyleSheet } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    mainContainer: {
      flex: 1,
    },
    container: {
      flex: 1,
      padding: vs(16),
    },
    categoryContainer: {
      flexDirection: 'row',
      gap: s(5),
      paddingBottom: s(8),
      width: '105%',
      alignItems: 'center',
    },
    categoryText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.category,
    },
    subCategoryText: {
      fontSize: vs(14),
      paddingLeft: vs(5),
      flexShrink: 1,
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      width: '99%',
      color: colors.subCategory,
    },
    title: {
      fontSize: vs(22),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      marginVertical: vs(5),
      color: colors.text,
    },
    featuredImage: {
      width: '100%',
      height: s(200),
      borderRadius: 8,
      marginTop: vs(5),
    },
    authorContainer: {
      flexDirection: 'row',
      marginTop: s(12),
      marginBottom: s(5),
    },
    authorInfo: {
      width: '90%',
      flexDirection: 'column',
    },
    authorText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
    },
    publishedAt: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.subCategory
    },
    contentContainer: {
      // marginTop: s(16),
    },
    kickerContainer: {
      borderWidth: 0.444,
      alignSelf: 'flex-start',
      padding: vs(5),
    },
    verticalLine: {
      width: vs(1),
      height: '80%',
      backgroundColor: 'grey',
      marginHorizontal: vs(5),
      color: colors.subCategory
    },
    subCategoryTextContainer: {
      width: '71%',
      justifyContent: 'center',
    },
    webViewContainer: {
      height: '100%',
      width: '100%',
    },
    playIcon: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: [{ translateX: s(-17) }, { translateY: s(-10) }],
    },
    videoContainer: {
      width: '100%',
      height: s(300),
      marginBottom: s(20),
      backgroundColor: '#000',
      borderRadius: s(10),
    },
    publishDateContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    captionText: {
      paddingLeft: s(10),
      marginTop: s(5),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
    },
    authorImage: {
      height: s(40),
      width: s(40),
      borderRadius: s(20),
      marginRight: s(5),
    },
    spotifyWebViewHeight: {
      height: s(110),
    },
    metaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      height: s(25),
    },
  });
};
