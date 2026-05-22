import { StyleSheet, Dimensions } from 'react-native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

const { width } = Dimensions.get('window');

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;

  return StyleSheet.create({
    container: {
      paddingHorizontal: s(10),
      marginVertical: vs(12),
    },
    itemContainer: {
      backgroundColor: colors.background,
      overflow: 'hidden',
      paddingHorizontal: vs(10),
      paddingVertical: vs(12),
    },
    imageStyle: {
      width: '100%',
      height: vs(220),
      borderRadius: s(10),
      resizeMode: 'cover',
    },
    titleText: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontSize: s(15),
      color: colors.text,
    },
    // Title / Section Headers
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: vs(15),
      marginBottom: vs(8),
    },
    // Subcategories Tabs
    subCategoriesContainer: {
      marginBottom: vs(10),
    },
    subCategoriesScroll: {
      paddingVertical: vs(4),
    },
    categoriesBtn: {
      backgroundColor: colors.border,
      paddingHorizontal: s(12),
      paddingVertical: vs(4),
      borderRadius: vs(20),
      marginRight: s(8),
    },
    selectedCategoriesBtn: {
      backgroundColor: colors.primaryBlue,
      paddingHorizontal: s(12),
      paddingVertical: vs(4),
      borderRadius: vs(20),
      marginRight: s(8),
    },
    subCategoriesText: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.summary,
    },
    selectedSubCategoriesText: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: '#101820',
    },
    noArticlesText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.summary,
      paddingVertical: vs(15),
      textAlign: 'center',
    },
    // Center Column - Swiper Carousel (Transparent Card style)
    carouselContainer: {
      width: width - s(20),
      height: vs(315),
      backgroundColor: 'transparent',
      marginBottom: vs(10),
    },
    slideWrapper: {
      width: width - s(32),
      height: vs(285),
      backgroundColor: 'transparent',
      marginHorizontal: s(6),
    },
    swiperItemImage: {
      width: '100%',
      height: vs(180),
      borderRadius: s(8),
      backgroundColor: colors.border,
    },
    carouselContent: {
      paddingVertical: vs(8),
      paddingHorizontal: 0,
      flex: 1,
      justifyContent: 'space-between',
    },
    carouselMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: s(6),
      marginBottom: vs(4),
    },
    carouselCategoryBadge: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.subCategory,
      textTransform: 'uppercase',
    },
    carouselSubCategoryBadge: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.subCategory,
      textTransform: 'uppercase',
    },
    carouselSeparator: {
      fontSize: vs(11),
      color: colors.border,
    },
    carouselTitle: {
      fontSize: vs(15),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(20),
    },
    carouselFooterRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: vs(4),
    },
    readTimeText: {
      fontSize: vs(11.5),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      color: '#EC2222',
    },
    // Left Column Hero (Index 0)
    leftHeroItem: {
      paddingVertical: vs(12),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
    },
    leftHeroTitle: {
      fontSize: vs(14.5),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(19),
      marginBottom: vs(8),
    },
    leftHeroImage: {
      width: '100%',
      height: vs(180),
      borderRadius: s(8),
      backgroundColor: colors.border,
      marginBottom: vs(8),
    },
    leftHeroMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(6),
    },
    // Left Column Item (Image on Right, Text on Left - Subsequent Items)
    leftColumnItem: {
      flexDirection: 'row',
      // paddingVertical: vs(12),
      // borderBottomWidth: StyleSheet.hairlineWidth,
      // borderBottomColor: colors.border,
      gap: s(12),
      alignItems: 'center',
    },
    leftTextContainer: {
      flex: 1,
      height: vs(76),
      justifyContent: 'space-between',
    },
    leftImage: {
      width: s(96),
      height: vs(72),
      borderRadius: s(6),
      backgroundColor: colors.border,
    },
    leftMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(6),
      marginBottom: vs(10),
    },
    leftLanguageLabel: {
      fontSize: vs(10.5),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.subCategory,
    },
    leftCategoryLabel: {
      fontSize: vs(10.5),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      color: colors.subCategory,
    },
    leftTitle: {
      fontSize: vs(13.5),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(17.5),
    },
    // Right Column Item (Image on Left, Text on Right - Horizontal)
    rightColumnItem: {
      flexDirection: 'row',
      paddingVertical: vs(12),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
      gap: s(12),
      alignItems: 'center',
    },
    rightImage: {
      width: s(96),
      height: vs(72),
      borderRadius: s(6),
      backgroundColor: colors.border,
    },
    rightTextContainer: {
      flex: 1,
      height: vs(72),
      justifyContent: 'space-between',
    },
    rightTitle: {
      fontSize: vs(13.5),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      color: colors.text,
      lineHeight: vs(17.5),
    },
    rightMetaRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: vs(4),
    },
    rightDate: {
      fontSize: vs(11),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      color: colors.subCategory,
    },
    vLine: {
      width: '100%',
      height: vs(1),
      backgroundColor: colors.border,
      marginTop: vs(5),
      marginBottom: vs(10),
    },
  });
};
