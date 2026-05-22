import { View, Text, Pressable } from 'react-native';
import { vs } from '@src/utils/scale';
import moment from 'moment';
import ImageComponent from '@src/components/Image';
import DFooter from '@src/components/dFooter';
import Icon from 'react-native-vector-icons/Ionicons';
import ListSkeleton from '@src/components/loaders/listSkeleton';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { Routes } from '@src/route';
import EmptyContentMessage from '@src/components/emptyContent/EmptyContentMessage';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import { useStyles } from './useStyles';
import { useTagPage } from './useTagPage';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '@src/slice';

export default function TagNews(props: any) {
  const {
    data,
    loading,
    loadMoreLoading,
    colors,
    isDarkMode,
    handleLoadMore,
    showLoadMore,
    //   navigation
  } = useTagPage(props);
  const { selectedLanguage } = useAppSelector((store) => store.language);
  const styles = useStyles();

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ ...styles.searchContainer, borderBottomColor: colors.border }}>
        <View style={styles.header}>
          <Icon
            name="arrow-back"
            size={vs(24)}
            color={isDarkMode ? '#fff' : '#000'}
            style={styles.backIcon}
            onPress={() => props?.navigation.goBack()}
          />
          <Text style={styles.tagTitle}>#{props?.route?.params?.title}</Text>
        </View>
      </View>
      {loading ? (
        <ListSkeleton />
      ) : (
        <Scroll>
          <View style={styles.viewStyle}>
            {data?.docs?.length > 0 ? (
              data?.docs?.map((item, index) => (
                <Pressable
                  key={index}
                  style={styles.newsItem}
                  onPress={() => props.navigation.push(Routes.DetailsPage, { slug: item.slug })}
                >
                  <ImageComponent source={{ uri: item?.image?.filename }} style={styles.image} />
                  <View style={styles.textContainer}>
                    <Text style={{ ...styles.title, color: colors.text }} numberOfLines={3}>
                      {item.title}
                    </Text>
                    <View style={styles.meta}>
                      <CategoryBlock
                        leftText={moment(item?.publishedAt)?.format('MMMM DD, YYYY')}
                        rightText={item.categoryId.name?.[selectedLanguage]}
                        leftTextStyle={{ ...styles.timestamp, color: colors.category }}
                        rightTextStyle={{ ...styles.timestamp, color: colors.subCategory }}
                      />
                    </View>
                  </View>
                </Pressable>
              ))
            ) : (
              <EmptyContentMessage />
            )}
            {showLoadMore && (
              <View style={styles.loadMore}>
                <LoadMoreButton loading={loadMoreLoading} onLoadMore={handleLoadMore} />
              </View>
            )}
          </View>
          <DFooter />
        </Scroll>
      )}
    </SafeAreaView>
  );
}
