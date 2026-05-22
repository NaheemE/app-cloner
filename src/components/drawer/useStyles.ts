import { StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';

export const useStyles = () => {
  const { colors } = useTheme() as CustomTheme;
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    logoWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: vs(2),
      marginTop: vs(20),
    },
    logoContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(2),
      flex: 0.8,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: vs(15),
      borderBottomWidth: 1,
      paddingTop: vs(5),
    },
    closeButton: {
      flex: 0.1,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    menuIcon: {
      marginLeft: vs(10),
    },
    menuItemText: {
      fontSize: vs(15),
      marginLeft: vs(10),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    customPageItem: {
      paddingHorizontal: vs(10),
      paddingVertical: vs(15),
    },
    customPageText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
    },
    categoryItem: {
      flexDirection: 'row',
      // paddingVertical: vs(8),
      justifyContent: 'space-between',
      // borderBottomWidth: 1,
      borderColor: colors.border,
    },
    categoryText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
      textTransform: 'uppercase',
      // lineHeight: vs(22),
    },
    subCategoryButton: {
      borderRadius: 40,
      paddingHorizontal: vs(8),
      paddingVertical: vs(2),
      flexDirection: 'row',
      alignItems: 'center',
      // minWidth: s(40),
      gap: vs(2),
      justifyContent: 'center',
      backgroundColor: colors.headerFilter,
    },
    subCategoryCount: {
      fontSize: vs(12),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    subCategoriesWrapper: {
      // padding: s(10),
      gap: vs(10),
      marginTop: vs(8),
      // paddingLeft: vs(6),
    },
    subCategoryText: {
      fontSize: vs(13),
      fontFamily: FONT_FAMILY.INTER_REGULAR,
    },
    darkModeToggle: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: vs(8),
      paddingVertical: vs(15),
    },
    iconWrapper: {
      padding: vs(8),
      borderWidth: 1,
      borderRadius: 8,
    },
    darkModeText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_BOLD,
    },
    contactContainer: {
      paddingVertical: s(10),
      justifyContent: 'center',
      alignItems: 'center',
    },
    contactTitle: {
      fontSize: vs(18),
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: s(5),
    },
    contactIcon: {
      marginRight: s(5),
    },
    contactText: {
      fontSize: vs(14),
      fontFamily: FONT_FAMILY.INTER_LIGHT,
    },
    menuItems: {
      gap: vs(20),
      marginTop: vs(20),
      paddingLeft: vs(5),
    },
    drawerItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: s(10),
    },
    drawerItemText: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontSize: vs(14),
      color: colors.text,
      textTransform: 'uppercase',
    },
    divider: {
      height: 1,
      backgroundColor: colors.border ?? '#E0E0E0',
      opacity: 0.5,
      marginVertical: vs(10),
    },
    scrollViewContent: {
      paddingBottom: vs(20),
      paddingHorizontal: vs(15),
    },
    catBtnContainer: {
      flexDirection: 'row',
      gap: vs(10),
      flexWrap: 'wrap',
      justifyContent: 'center',
      marginVertical: vs(18),
    },
    catBtn: {
      backgroundColor: '#F5F5F5',
      paddingVertical: vs(3),
      paddingHorizontal: vs(10),
      borderRadius: 8,
      alignItems: 'center',
    },
    catBtnText: {
      fontFamily: FONT_FAMILY.INTER_SEMIBOLD,
      fontSize: vs(13),
      color: '#000000',
      lineHeight: vs(18),
    },
    headerIconsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: vs(10),
      justifyContent: 'flex-end',
      marginRight: vs(20),
    },
  });
};
