import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useNavigation, useTheme } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { vs } from '@utils/scale';
import { useStyles } from './useStyles';
import SettingsIcon from '@assets/icons/settings.svg';
import { Routes } from '@src/route';
import { NotificationIcon } from '@assets/icons';
import { handleInAppBrowser } from '../header/header';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '@src/slice';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const PLogo = require('@assets/imgs/prajasakthi.png');

interface DrawerContentProps {
  closeDrawer: () => void;
  data: any[];
  expandedCategoryId: string | null;
  toggleCategory: (id: string) => void;
  setIsPodcast: (name: string) => void;
}

export const DrawerContent = ({
  closeDrawer,
  data,
  expandedCategoryId,
  toggleCategory,
  setIsPodcast,
}: DrawerContentProps) => {
  const { colors } = useTheme();
  const { navigate } = useNavigation<any>();
  const styles = useStyles();
  const { t } = useTranslation();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const insets = useSafeAreaInsets();

  const CATEGORY_NAME = [
    // {
    //   id: '1',
    //   name: t('E_PAPER'),
    //   onPress: () => handleInAppBrowser(selectedLanguage),
    //   slug: 'e-paper',
    // },
    {
      id: '2',
      name: t('LATEST_NEWS'),
      route: Routes.NewsListSection,
      slug: 'all-news',
    },
    {
      id: '3',
      name: t('ARTICLES'),
      route: Routes.NewsListSection,
      slug: 'article-periodicals',
    },
    {
      id: '4',
      name: t('INTERVIEWS'),
      route: Routes.NewsListSection,
      slug: 'interviews',
    },
    {
      id: '5',
      name: t('VISUAL_STORIES'),
      route: Routes.VisualStoriesFullBlock,
      slug: 'visual-stories',
    },
    {
      id: '6',
      name: t('PHOTO_STORIES'),
      route: Routes.Gallery,
      slug: 'photo-stories',
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollViewContent}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.logoWrapper}>
          <View style={styles.logoContainer}>
            <Image source={PLogo} style={{ height: vs(35), width: vs(120), resizeMode: 'cover' }} />
          </View>
          <View style={styles.headerIconsContainer}>
            {/* <TouchableOpacity
              onPress={() => {
                navigate(Routes.Notifications);
                closeDrawer();
              }}
              style={[styles.closeButton, { marginRight: s(15) }]}
            >
              <NotificationIcon color={iconColor} width={s(20)} height={s(20)} />
            </TouchableOpacity> */}
            <TouchableOpacity
              onPress={() => (navigate as any)(Routes.Settings)}
              style={styles.closeButton}
            >
              <SettingsIcon color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Drawer Items */}
        <View style={styles.menuItems}>
          {/* First 2 items */}
          {CATEGORY_NAME.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.drawerItem}
              onPress={() => {
                if (item?.onPress) {
                  item.onPress();
                } else {
                  navigate(item.route, {
                    slug: item.slug,
                    title: item.name,
                    podcast: item?.name === 'Podcasts',
                  });
                }

                closeDrawer();
              }}
            >
              {/* <item.icon width={s(20)} height={s(20)} color={iconColor} /> */}
              <Text style={styles.drawerItemText}>{item.name}</Text>
            </TouchableOpacity>
          ))}

          {/* Divider */}
          <View style={styles.divider} />

          {data?.map((category: any, ind) => (
            <View key={ind?.toString()}>
              <TouchableOpacity
                onPress={() => {
                  navigate(Routes.Category, {
                    slug: category?.slug,
                    title: category.name,
                  });
                  closeDrawer();
                }}
                style={[styles.categoryItem, { borderColor: colors.border }]}
              >
                <Text style={[styles.categoryText, { color: colors.text }]}>{category?.name}</Text>
                {Boolean(category?.subCategories?.length) && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      toggleCategory(category?.id);
                      setIsPodcast(category?.name);
                    }}
                    hitSlop={{ left: 10 }}
                    style={[styles.subCategoryButton, { backgroundColor: colors.headerFilter }]}
                  >
                    <Text style={[styles.subCategoryCount, { color: colors.text }]}>
                      {category?.subCategories?.length}
                    </Text>
                    <Ionicons
                      name={expandedCategoryId === category?.id ? 'chevron-up' : 'chevron-down'}
                      size={vs(16)}
                      color="#bababa"
                    />
                  </TouchableOpacity>
                )}
              </TouchableOpacity>

              {/* SubCategories */}
              {expandedCategoryId === category?.id && category?.subCategories && (
                <View style={styles.subCategoriesWrapper}>
                  {category?.subCategories?.map((subCategory: any) => (
                    <TouchableOpacity
                      key={subCategory?.id}
                      onPress={() => {
                        navigate(Routes.SubCategory, {
                          slug: subCategory?.slug,
                          title: subCategory?.name,
                          podcast: category?.name === 'Podcasts',
                        });
                        closeDrawer();
                      }}
                    >
                      <Text style={[styles.subCategoryText, { color: colors.text }]}>
                        {subCategory?.name.trim()}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};
