import React from 'react';
import { View, Dimensions } from 'react-native';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { useTheme } from '@react-navigation/native';
import { s } from '@src/utils/scale';
import { CustomTheme } from '@src/utils/theme';
import NewsTitle from '@src/components/newsTitle';
import { useStyles } from './useStyles';
import { useTopBarTrendingNews } from './useTopBarTrendingNews';
import { TrendingNewsCard } from './TrendingNewsCard';

const { width } = Dimensions.get('window');

export default function TopBarTrendingNews() {
  const {
    data,
    ref,
    progress,
    onPressPagination,
    handleNavigateToDetails,
    handleNavigateToCategory,
    handleNavigateToSubCategory,
  } = useTopBarTrendingNews();

  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <View style={{ paddingBottom: s(1), backgroundColor: colors.background, paddingTop: s(10) }}>
      <View style={styles.titleContainer}>
        <NewsTitle title="Trending News" />
      </View>
      <Carousel
        ref={ref}
        width={width}
        height={width * 0.56}
        data={data}
        onProgressChange={progress}
        pagingEnabled
        loop
        autoPlay
        autoPlayInterval={3500}
        scrollAnimationDuration={800}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: s(50),
        }}
        renderItem={({ item }) => (
          <TrendingNewsCard
            item={item}
            onNavigateToDetails={handleNavigateToDetails}
            onNavigateToCategory={handleNavigateToCategory}
            onNavigateToSubCategory={handleNavigateToSubCategory}
          />
        )}
        style={styles.container}
      />

      <Pagination.Basic
        progress={progress}
        data={data}
        dotStyle={[styles.dot, { backgroundColor: '#D9D9D9' }]}
        containerStyle={styles.paginationContainer}
        onPress={onPressPagination}
        activeDotStyle={[styles.activeDot, { backgroundColor: '#0087CD' }]}
      />
    </View>
  );
}
