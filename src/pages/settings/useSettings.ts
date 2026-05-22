import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAppSelector, useAppDispatch } from '@src/slice/store';
import { setUserTheme } from '@src/slice/theme.slice.ts/index';
import { Routes } from '@src/route';
import { useTranslation } from 'react-i18next';

export const useSettings = () => {
  const [isLanguageModalVisible, setIsLanguageModalVisible] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const selectedLanguage = useAppSelector((state) => state.language?.selectedLanguage) || 'English';
  const { t } = useTranslation();

  const toggleTheme = (value: boolean) => {
    dispatch(setUserTheme(value ? 'dark' : 'light'));
  };

  const toggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    // Add logic to persist or update notification settings here
  };

  const settingsData = [
    {
      title: t('GENERAL'),
      data: [
        // {
        //   id: '1',
        //   title: t('LANGUAGE'),
        //   subtitle: selectedLanguage === 'te' ? 'Telugu' : 'English',
        //   type: 'text', // Just text/custom
        //   onPress: () => setIsLanguageModalVisible(true), // Handle language change or navigation
        // },
        {
          id: '2',
          title: 'Dark Mode',
          type: 'toggle',
          value: isDarkMode,
          onValueChange: toggleTheme,
        },
      ],
    },
    // {
    //   title: 'Alerts',
    //   data: [
    //     {
    //       id: '3',
    //       title: 'Notification',
    //       type: 'toggle',
    //       value: notificationsEnabled,
    //       onValueChange: toggleNotifications,
    //     },
    //   ],
    // },
    {
      title: t('EXTERNAL'),
      data: [
        {
          id: '4',
          title: t('PRIVACY_POLICY'),
          type: 'link',
          onPress: () => (navigation as any).navigate(Routes.PrivacyPolicy),
        },
        {
          id: '5',
          title: t('TERMS_OF_USE'),
          type: 'link',
          onPress: () => (navigation as any).navigate(Routes.TermsCondition),
        },
      ],
    },
  ];

  return {
    settingsData,
    isLanguageModalVisible,
    setIsLanguageModalVisible,
  };
};
