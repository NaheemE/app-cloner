import React, { useEffect } from 'react';
import {
  CommonActions,
  NavigationContainer,
  createNavigationContainerRef,
  getStateFromPath as defaultGetStateFromPath,
} from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';
import { DrawerNavigator } from './DrawerNavigator';
import Register from '@src/pages/register';
import Login from '@src/pages/login';
import Search from '@src/pages/seacrhPage';
import DetailsPage from '@src/pages/detailsPage';
import TagNews from '@src/pages/tagPage';
import ShortsPlayer from '@src/pages/shortsPlayer';
import BootSplash from 'react-native-bootsplash';
import PhotoStoriesPage from '@src/pages/detailsPage/PhotoStories';
import GetStarted from '@src/pages/getStarted';
import { StatusBar, useColorScheme } from 'react-native';
import Category from '@src/pages/categoryPage';
import SubCategory from '@src/pages/categoryPage/subCategoryListing';
import Profile from '@src/pages/profilePage/Profile';
import SingleShortPlayer from '@src/pages/shortsPlayer/singleShortPlayer';
import VisualStoriesFullBlock from '@src/pages/visualStoriesFullBlock';
import BookMarks from '@src/pages/bookmarks';
import CategoryDetails from '@src/pages/detailsPage/categoryDetails';
import TagsDetails from '@src/pages/detailsPage/tagsDetails';
import SubCategoryDetails from '@src/pages/detailsPage/subCategoryDetails';
import Gallery from '@src/pages/gallery';
import ForgotPswd from '@src/pages/forgotPswd';
import NewsByReporter from '@src/pages/newsByReporter';
import Shorts from '@src/pages/shorts';
import NewsListSection from '@src/pages/latestNews/NewsListSection';
import Photographers from '@src/pages/photographers';
import { darkTheme, lightTheme } from '@src/utils/theme';
import { inAppBrowser } from '@src/utils/inAppBrowser';
import Settings from '@src/pages/settings';
import ChangeLanguage from '@src/pages/changeLanguage';
import { setSystemTheme } from '@src/slice/theme.slice.ts';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Notifications from '@src/pages/Notifications';
import PrivacyPolicy from '@src/pages/privacyPolicy';
import TermsCondition from '@src/pages/termsCondition';
import { initializeI18Next } from '@src/language/i18nextConfig';
import { useTranslation } from 'react-i18next';

const Stack = createNativeStackNavigator();
export const navigationRef = createNavigationContainerRef();

export function navigate(name: any, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.navigate(name as never, params as never);
  }
}

export const resetToHome = () => {
  if (navigationRef.isReady()) {
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: Routes.GetStarted }],
      }),
    );
  }
};

export const AppStackNavigator = () => {
  const { isLanguageSelected } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'slide_from_right',
      }}
      // initialRouteName={isLanguageSelected ? Routes.GetStarted : Routes.ChangeLanguage}
      initialRouteName={Routes.GetStarted}
    >
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.GetStarted}
        component={GetStarted}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Register} component={Register} />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Login} component={Login} />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Search} component={Search} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.DetailsPage}
        component={DetailsPage}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.TagNews} component={TagNews} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.ShortsPlayer}
        component={ShortsPlayer as React.ComponentType<any>}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes?.PhotoStoriesPage}
        component={PhotoStoriesPage}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Category} component={Category} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.SubCategory}
        component={SubCategory}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Profile} component={Profile} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.SingleShortPlayer}
        component={SingleShortPlayer}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.VisualStoriesFullBlock}
        component={VisualStoriesFullBlock}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.BookMarks}
        component={BookMarks}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.CategoryDetails}
        component={CategoryDetails}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.TagsDetails}
        component={TagsDetails}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.SubCategoryDetails}
        component={SubCategoryDetails}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Gallery} component={Gallery} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.ForgotPswd}
        component={ForgotPswd}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.NewsByReporter}
        component={NewsByReporter}
      />
      <Stack.Screen options={{ headerShown: false }} name={Routes.Shorts} component={Shorts} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.NewsListSection}
        component={NewsListSection}
      />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.Photographers}
        component={Photographers}
      />
      <Stack.Screen options={{ headerShown: true }} name={Routes.Settings} component={Settings} />
      <Stack.Screen
        options={{ headerShown: false }}
        name={Routes.ChangeLanguage}
        component={ChangeLanguage}
      />
      <Stack.Screen
        options={{ headerShown: true }}
        name={Routes.Notifications}
        component={Notifications}
      />
      <Stack.Screen
        options={{ headerShown: true, title: t('PRIVACY_POLICY') }}
        name={Routes.PrivacyPolicy}
        component={PrivacyPolicy}
      />
      <Stack.Screen
        options={{ headerShown: true, title: t('TERMS_OF_USE') }}
        name={Routes.TermsCondition}
        component={TermsCondition}
      />
    </Stack.Navigator>
  );
};

export const MainNavigator = () => {
  const colorScheme = useColorScheme();
  const dispatch = useAppDispatch();
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const config = {
    screens: {
      DetailsPage: ':linkCategory/:linkSubcategory/:linkSlug',
      VisualStoriesFullBlock: 'visual-stories/:linkVisual',
      PhotoStoriesPage: 'photo-stories/news-in-pics/:linkPhotoStories',
      SingleShortPlayer: 'shorts/:linkShort',
      Login: 'login',
    },
  };

  const handleInAppBrowser = () => {
    inAppBrowser('https://www.prajasakti.com/epaper');
  };

  const handleResetPassword = (path: string) => {
    // Implement reset password handling if needed
    console.log('Reset password path:', path);
  };

  const linking = {
    prefixes: [
      'https://www.prajasakti.com',
      'https://dev.prajasakti.info',
      'https://uat.prajasakti.info',
    ],
    config,

    getStateFromPath: (path: string, options: any) => {
      // console.log('Original Path:', path);
      if (path.startsWith('/interviews/')) {
        path = path.replace('/interviews/', 'news/interviews/');
        // console.log('Rewritten Path:', path);
      } else if (path.startsWith('/articles-periodicals/')) {
        path = path.replace('/articles-periodicals/', 'news/articles-periodicals/');
        // console.log('Rewritten Path:', path);
      } else if (path === '/epaper') {
        // console.log('in navigation epaper', path);
        handleInAppBrowser();
      } else if (path.startsWith('/reset-password')) {
        console.log('inside reset passwrd', path);
        handleResetPassword(path);
      } else if (path.startsWith('/podcasts/')) {
        const slug = path.replace('/podcasts/', '');
        // console.log('in navigation podcast', path);
        return {
          routes: [
            {
              name: 'DetailsPage',
              params: {
                linkCategory: 'podcasts', // Pass 'podcasts' as linkCategory
                linkSubcategory: null, // No subcategory in this case
                linkSlug: slug, // Pass extracted slug
              },
            },
          ],
        };
      }
      const state = defaultGetStateFromPath(path, options);
      // console.log('Generated State:', state);
      return state;
    },
  };

  useEffect(() => {
    if (!colorScheme) {
      return;
    }
    dispatch(setSystemTheme(colorScheme));
  }, [colorScheme, dispatch]);

  useEffect(() => {
    initializeI18Next(selectedLanguage);
  }, []);

  return (
    <>
      <StatusBar
        backgroundColor={isDarkMode ? '#2F2F2F' : '#FFFFFF'}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />
      <NavigationContainer
        theme={isDarkMode ? darkTheme : lightTheme}
        ref={navigationRef}
        linking={linking}
        onReady={() => {
          BootSplash.hide();
        }}
      >
        <DrawerNavigator>
          <AppStackNavigator />
        </DrawerNavigator>
      </NavigationContainer>
    </>
  );
};
