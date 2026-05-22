import React, { useCallback } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Routes } from '@src/route';
import Header from '@src/components/header/header';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { ShortsItem } from '@src/components';
import { VideoShort } from '@src/types';
import HeaderFilters from '@src/components/headerFilterItems';
import { useStyles } from './useStyles';
import { useShorts } from './useShorts';

const Shorts = () => {
  const { data, loading, colors, handleShortPress } = useShorts();

  const styles = useStyles();

  const renderItem = useCallback(
    ({ item }: { item: VideoShort }) => (
      <ShortsItem
        title={item.title}
        videoUrl={item.thumbnail?.url || ''}
        onPress={() => handleShortPress(item)}
      />
    ),
    [handleShortPress],
  );

  return (
    <SafeAreaView style={{ ...styles.safeArea, backgroundColor: colors.background }}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <Scroll
          useFlatList
          ListEmptyComponent={
            <View style={styles.contentCenter}>
              <Text style={styles.noShortsText}>No Shorts Found.</Text>
            </View>
          }
          data={data}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          screenName={Routes.Shorts}
          style={styles.scrollStyle}
          contentContainerStyle={styles.gridContainer}
          numColumns={2}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={50}
          initialNumToRender={6}
          windowSize={5}
          columnWrapperStyle={styles.columnWrapper}
          ListHeaderComponent={
            <View>
              <Header />
              <HeaderFilters />
              <Text style={styles.title}>SHORTS</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Shorts;
