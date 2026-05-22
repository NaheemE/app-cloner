import React from 'react';
import { View } from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { SidebarNewsListBlockType } from '@src/types/page';
import { vs } from '@src/utils/scale';
import NewsTitle from '@src/components/newsTitle';
import { useStyles } from './useStyles';
import VerticalNewsCard from '@src/components/VerticalNewsCard';
import { useSidebarNewsListBlock } from './useSidebarNewsListBlock';

export default function SidebarNewsListBlock({
  block,
  pageSlug,
}: {
  block: SidebarNewsListBlockType;
  pageSlug: string;
}) {
  const { data, onTitlePress } = useSidebarNewsListBlock({ block, pageSlug });
  const styles = useStyles();

  const renderCard = (item: any, index: number) => <VerticalNewsCard key={index} item={item} />;

  if (!data?.length || data[0] === null) {
    return null;
  }

  return (
    <View>
      <View style={{ paddingLeft: vs(10) }}>
        <NewsTitle
          title={block?.title}
          color="blue"
          onPress={onTitlePress}
          disabled={block?.title === "Don't Miss It"}
        />
      </View>
      <SwiperFlatList
        data={data}
        renderItem={({ item, index }) => renderCard(item, index)}
        contentContainerStyle={{ paddingHorizontal: vs(10), gap: vs(10) }}
      />
    </View>
  );
}
