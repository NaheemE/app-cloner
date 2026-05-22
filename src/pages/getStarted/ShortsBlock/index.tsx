import React from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { vs } from '@src/utils/scale';
import ImageComponent from '@src/components/Image';
import { ShortsBlockType } from '@src/types/page';
import { VideoShort } from '@src/types';
import { useStyles } from './useStyles';
import PlayIcon from '@src/assets/icons/playIcon.svg';
import { useShortsBlock } from './useShortsBlock';

export default function ShortsBlock({ block }: { block: ShortsBlockType }) {
  const { data, onShortPress } = useShortsBlock({ block });
  const styles = useStyles();

  const renderItem = ({ item }: { item: VideoShort }) => (
    <Pressable onPress={() => onShortPress(item)} style={styles.newsBlock}>
      <ImageComponent source={{ uri: item?.thumbnail?.url ?? '' }} style={styles.thumbnail} />
      <View style={styles.overlay}>
        <View style={styles.textContainer}>
          <PlayIcon />
          <Text style={styles.featuredTitle} numberOfLines={1}>
            {item.title}
          </Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={{ padding: vs(10) }}>
      <NewsTitle title={block?.title} />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.gridContainer}
        ListEmptyComponent={<Text>No shorts available</Text>}
      />
    </View>
  );
}
