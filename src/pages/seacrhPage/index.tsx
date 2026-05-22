import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { s, vs } from '@src/utils/scale';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { Routes } from '@src/route';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArticleType } from '@src/types/article';
import EmptyContentMessage from '@src/components/emptyContent/EmptyContentMessage';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { useStyles } from './useStyles';
import { useSearch } from './useSearch';
import { SearchResultItem } from './SearchResultItem';
import { useTranslation } from 'react-i18next';

export default function Search({ navigation }: any) {
  const { t } = useTranslation();
  const {
    searchQuery,
    data,
    keywords,
    loading,
    listLoading,
    colors,
    isDarkMode,
    showLoadMore,
    handleLoadMore,
    handleQueryChange,
    //   navigation // defined in prop
  } = useSearch();
  const styles = useStyles();
  const handleNavigateToDetails = (slug: string) => {
    navigation.navigate('DetailsPage', {
      slug,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ ...styles.searchContainer, borderBottomColor: colors.border }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={vs(24)} color={colors.text} />
        </TouchableOpacity>
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder={t('SEARCH_DESC')}
          placeholderTextColor={colors.subCategory}
          value={searchQuery}
          onChangeText={handleQueryChange}
        />
      </View>
      {loading ? (
        <ActivityIndicator size="small" style={styles.activityIndicator} />
      ) : (
        <Scroll style={styles.newsList} screenName={Routes.Search}>
          {!searchQuery && (
            <View style={styles.keywordsContainer}>
              <Text style={{ ...styles.sectionTitle, color: colors.text }}>
                {t('MOST_SEARCHED_KEY_WORDS_NEWS')}
              </Text>
              {keywords?.map((keyword: any) => (
                <TouchableOpacity
                  key={keyword}
                  onPress={() => {
                    handleQueryChange(keyword);
                  }}
                >
                  <Text style={{ ...styles.keyword, color: colors.text }}>{keyword}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
          <FlatList
            data={data?.docs}
            style={{ paddingTop: vs(10) }}
            renderItem={({ item }) => (
              <SearchResultItem
                item={item}
                onPress={handleNavigateToDetails}
                isDarkMode={isDarkMode}
              />
            )}
            keyExtractor={(item: ArticleType) => item?.id}
            scrollEnabled={false}
            ListFooterComponent={
              showLoadMore ? (
                <View style={styles.loadMoreContainer}>
                  <LoadMoreButton loading={listLoading} onLoadMore={handleLoadMore} />
                </View>
              ) : null
            }
            contentContainerStyle={styles.listContaier}
            ListEmptyComponent={
              loading ? null : (
                <EmptyContentMessage
                  containerStyle={styles.emptyMessage}
                  message={t('NO_ARTICLES_AVAILABLE')}
                />
              )
            }
          />
          <View style={{ height: s(60) }} />
        </Scroll>
      )}
    </SafeAreaView>
  );
}
