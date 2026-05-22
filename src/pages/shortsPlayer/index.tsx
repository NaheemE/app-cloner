/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react';
import { View, FlatList, ActivityIndicator, StatusBar, LayoutChangeEvent } from 'react-native';
import { useStyles } from './useShortsPlayerStyles';
import { useShortsPlayer } from './useShortsPlayer';
import { ShortVideoItem } from './ShortVideoItem';

const VISIBLE_ITEMS = 3;

export default function ShortsPlayer(props: { route: { params: { selectedShortId: string } } }) {
  const {
    data,
    selectedIndex,
    videoRefs,
    flatListRef,
    isPaused,
    setIsPaused,
    isBuffering,
    setIsBuffering,
    currentProgress,
    likeCount,
    layout,
    setLayout,
    insets,
    navigation,
    handleLike,
    handleShare,
    onLoad,
    handleProgress,
    handleBuffer,
    onViewableItemsChanged,
    getItemLayout,
  } = useShortsPlayer(props);

  const styles = useStyles();

  const viewabilityConfig = {
    itemVisiblePercentThreshold: 80,
    minimumViewTime: 100,
  };

  return (
    <View
      style={{ ...styles.container, marginBottom: insets.bottom }}
      onLayout={(e: LayoutChangeEvent) => {
        setLayout(e.nativeEvent.layout);
      }}
    >
      <StatusBar backgroundColor="transparent" translucent barStyle="light-content" />
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={({ item, index }) => (
          <ShortVideoItem
            item={item}
            index={index}
            selectedIndex={selectedIndex}
            isPaused={isPaused}
            isBuffering={isBuffering}
            currentProgress={currentProgress}
            likeCount={likeCount}
            layout={layout}
            videoRefs={videoRefs}
            setIsPaused={setIsPaused}
            setIsBuffering={setIsBuffering}
            onLoad={onLoad}
            handleProgress={handleProgress}
            handleBuffer={handleBuffer}
            handleLike={handleLike}
            handleShare={handleShare}
            navigation={navigation}
          />
        )}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={getItemLayout}
        ListEmptyComponent={
          <View style={[styles.emptyContainer, { height: layout.height }]}>
            <ActivityIndicator size="large" color="#ffffff" />
          </View>
        }
        windowSize={VISIBLE_ITEMS}
        removeClippedSubviews={true}
        initialNumToRender={3}
        maxToRenderPerBatch={2}
        updateCellsBatchingPeriod={50}
        onEndReachedThreshold={0.5}
        decelerationRate="fast"
        bounces={false}
        snapToInterval={layout.height}
        contentContainerStyle={styles.flatListContent}
      />
    </View>
  );
}
