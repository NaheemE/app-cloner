import { View, Text, Pressable, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@react-navigation/native';
import { s, vs } from '@src/utils/scale';
import ListSkeleton from '@src/components/loaders/listSkeleton';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { Routes } from '@src/route';
import DFooter from '@src/components/dFooter';
import { SubCategoryItem } from '@src/components';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useSubCategoryListingStyles';
import { useSubCategoryListing } from './useSubCategoryListing';
import { useAppSelector } from '@src/slice';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { isIOS } from '@src/utils';
import { useNavigationMode } from 'react-native-navigation-mode';

export default function SubCategory(props: any) {
  const { t } = useTranslation();
  const { data, loading, filters, showLoadMore, handleLoadMore, onItemPress } =
    useSubCategoryListing(props);
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const insets = useSafeAreaInsets();
  const { navigationMode } = useNavigationMode();

  const bottomPadding = () => {
    if (isIOS) return insets.bottom;
    else {
      switch (navigationMode?.interactionMode) {
        case 0:
          return vs(navigationMode?.navigationBarHeight);
        case 1:
          return vs(navigationMode?.navigationBarHeight * 2);
        case 2:
          return vs(navigationMode?.navigationBarHeight * 2);
        default:
          return vs(40);
      }
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    return (
      <SubCategoryItem
        key={item?._id || index}
        item={item}
        onPress={onItemPress}
        isPodcast={props?.route?.params?.podcast}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {!props?.podcast && (
        <View style={styles.searchContainer}>
          <View style={styles.headerContainer}>
            <Icon
              name="arrow-back"
              size={s(24)}
              color={colors.text}
              style={{ marginTop: s(3) }}
              onPress={() => props?.navigation.goBack()}
            />
            <Text style={styles.tagTitle}>
              {data?.docs?.[0]?.subCategoryId?.name?.[selectedLanguage] ||
                props?.route?.params?.title}
            </Text>
          </View>
        </View>
      )}
      {loading && filters.page === 1 ? (
        <ListSkeleton />
      ) : !props?.podcast ? (
        <Scroll
          style={styles.newsList}
          contentContainerStyle={{ paddingBottom: bottomPadding() }}
          screenName={Routes.SubCategory}
        >
          <View style={styles.listContainer}>
            <FlatList
              data={data?.docs}
              renderItem={renderItem}
              scrollEnabled={false}
              keyExtractor={(item, index) => (item?._id ? item._id.toString() : index.toString())}
              removeClippedSubviews={true}
              windowSize={10}
            />
            {showLoadMore && (
              <View style={styles.loadMoreContainer}>
                <Pressable onPress={handleLoadMore} disabled={loading} style={styles.loadMoreBtn}>
                  <Text style={styles.loadMoreText}>{loading ? 'Loading...' : 'Load More'}</Text>
                </Pressable>
              </View>
            )}
          </View>
          {!props?.podcast && <DFooter />}
        </Scroll>
      ) : (
        <SafeAreaView style={styles.newsList}>
          <View style={styles.listContainer}>
            {data?.docs?.length > 0 ? (
              data?.docs?.map((item: any, index: number) => (
                <SubCategoryItem key={index} item={item} onPress={onItemPress} isPodcast={true} />
              ))
            ) : (
              <Text>{t('NO_ARTICLES_AVAILABLE')}</Text>
            )}
          </View>
          {!props?.podcast && <DFooter />}
        </SafeAreaView>
      )}
    </SafeAreaView>
  );
}
