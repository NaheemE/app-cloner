import { Theme } from '@react-navigation/native';
import { FONT_FAMILY } from '../constants';

type Elements =
  | 'error'
  | 'vLine'
  | 'category'
  | 'summary'
  | 'headerFilter'
  | 'subCategory'
  | 'invertedText'
  | 'profileBorder'
  | 'primaryBlue'
  | 'placeHolder';

export type CustomTheme = Theme & {
  colors: Record<Elements, string>;
};

export enum Colors {
  black = '#000000',
  darkGrey = '#2F2F2F',
  mediumGrey = '#555555',
  lightGrey = '#EDEDED',
  red = '#FF0000',
  white = '#FFFFFF',
  textBlack = '#36454F',
  headerGrey = '#1E1E1E',
  subGrey = '#999',
  cardLightGrey = '#f9f9f9',
  profileBorderLight = '#DBDBDB',
  profileBorderDark = '#212121',
  background = '#FAFAFA',
  primaryBlue = '#0087CD',
}

export const darkTheme: CustomTheme = {
  dark: true,
  colors: {
    primary: Colors.white,
    background: Colors.darkGrey,
    card: Colors.headerGrey,
    text: Colors.white,
    invertedText: Colors.black,
    border: Colors.mediumGrey,
    notification: Colors.darkGrey,
    error: Colors.red,
    vLine: Colors.lightGrey,
    category: Colors.lightGrey,
    summary: Colors.lightGrey,
    headerFilter: Colors.headerGrey,
    subCategory: Colors.subGrey,
    profileBorder: Colors.profileBorderDark,
    primaryBlue: Colors.primaryBlue,
    placeHolder: Colors.subGrey,
  },
  fonts: {
    regular: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontWeight: '500',
    },
    bold: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontWeight: '800',
    },
    heavy: {
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      fontWeight: 'bold',
    },
  },
};

export const lightTheme: CustomTheme = {
  dark: false,
  colors: {
    primary: Colors.black,
    background: Colors.background,
    card: Colors.white,
    text: Colors.textBlack,
    invertedText: Colors.white,
    border: Colors.profileBorderLight,
    notification: Colors.darkGrey,
    error: Colors.red,
    vLine: Colors.black,
    category: Colors.black,
    summary: Colors.mediumGrey,
    headerFilter: Colors.lightGrey,
    subCategory: Colors.subGrey,
    profileBorder: Colors.profileBorderLight,
    primaryBlue: Colors.primaryBlue,
    placeHolder: Colors.mediumGrey,
  },
  fonts: {
    regular: {
      fontFamily: FONT_FAMILY.INTER_REGULAR,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: FONT_FAMILY.INTER_MEDIUM,
      fontWeight: '500',
    },
    bold: {
      fontFamily: FONT_FAMILY.INTER_BOLD,
      fontWeight: '800',
    },
    heavy: {
      fontFamily: FONT_FAMILY.INTER_EXTRABOLD,
      fontWeight: 'bold',
    },
  },
};
