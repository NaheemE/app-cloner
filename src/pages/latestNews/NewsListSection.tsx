import { View, Text, Pressable, ScrollView, Dimensions } from 'react-native';
import { s } from '@src/utils/scale';
import Icon from 'react-native-vector-icons/Ionicons';
import ListSkeleton from '@src/components/loaders/listSkeleton';
import DFooter from '@src/components/dFooter';
import { useStyles } from './useStyles';
import { useNewsListSection } from './useNewsListSection';
import { NewsItem } from './NewsItem';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEVICE_HEIGHT = Dimensions.get('window').height;

export default function NewsListSection(props: any) {
  const {
    data,
    loading,
    filters,
    colors,
    isArticles,
    isInterviews,
    handleLoadMore,
    showLoadMore,
    navigation,
    t,
  } = useNewsListSection(props);
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      {!props?.podcast && (
        <View style={{ ...styles.searchContainer, borderBottomColor: colors.border }}>
          <View style={styles.titleContainer}>
            <Icon
              name="arrow-back"
              size={s(24)}
              color={colors.text}
              style={{ marginTop: s(3) }}
              onPress={() => props?.navigation.goBack()}
            />
            <Text style={styles.tagTitle}>{props?.route?.params?.title}</Text>
          </View>
        </View>
      )}
      {loading && filters.page === 1 ? (
        <ListSkeleton />
      ) : (
        <ScrollView style={styles.newsList}>
          <View style={{ padding: s(10), minHeight: 0.75 * DEVICE_HEIGHT }}>
            {data?.docs?.length > 0 ? (
              data?.docs?.map((item, index) => (
                <NewsItem
                  key={index}
                  item={item}
                  index={index}
                  isArticles={isArticles}
                  isInterviews={isInterviews}
                  navigation={navigation}
                />
              ))
            ) : (
              <Text>{t('NO_ARTICLES_AVAILABLE')}</Text>
            )}
            {showLoadMore && (
              <View style={styles.loadMoreContainer}>
                <Pressable onPress={handleLoadMore} disabled={loading} style={styles.loadMoreBtn}>
                  <Text style={styles.loadMoreText}>{loading ? 'Loading...' : 'Load More'}</Text>
                </Pressable>
              </View>
            )}
          </View>
          <DFooter />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
