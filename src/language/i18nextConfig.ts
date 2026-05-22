import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './json/en.json';
import te from './json/te.json';
import { LangCode } from './languageList';

const resources = {
  en: {
    translation: en,
  },
  te: {
    translation: te,
  },
};

export const initializeI18Next = (initialLang: string = LangCode.en) => {
  return i18n.use(initReactI18next).init({
    lng: initialLang,
    fallbackLng: LangCode.en,
    resources,
    interpolation: {
      escapeValue: false,
    },
  });
};
