import { View, Text, TouchableOpacity } from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import NewsTitle from '@src/components/newsTitle';
import { Routes } from '@src/route';
import { vs } from '@src/utils/scale';
import { HorizontalNewsOverImageBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import VerticalNewsCard from '@src/components/VerticalNewsCard';
import { useHorizontalNewsOverImageBlock } from './useHorizontalNewsOverImageBlock';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const HorizontalNewsOverImageBlock = ({
  block,
  pageSlug,
}: {
  block: HorizontalNewsOverImageBlockType;
  pageSlug: string;
}) => {
  const { data, bannerItem, navigation } = useHorizontalNewsOverImageBlock({ block, pageSlug });
  const styles = useStyles();

  const renderCard = (item: any, index: number) => (
    <VerticalNewsCard
      key={index}
      item={item}
      showCategoryTime={false}
      imageStyle={styles.imgStyle}
      containerStyle={styles.cardContainer}
      numberOfLines={2}
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
    />
  );

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <NewsTitle title="Blog" />
      <SwiperFlatList
        autoplay
        autoplayLoop
        data={data}
        renderItem={({ item, index }) => renderCard(item, index)}
        contentContainerStyle={{
          paddingVertical: vs(10),
          gap: vs(10),
        }}
      />

      {bannerItem && (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate(Routes.DetailsPage, {
              slug: bannerItem.slug,
            })
          }
          style={styles.bannerContainer}
        >
          <ImageComponent
            source={{ uri: imageUriSelector(bannerItem?.image) }}
            style={styles.bannerImage}
            isBackground={true}
          >
            <View style={styles.overlay} />
            <Text numberOfLines={2} style={styles.bannerTitle}>
              {bannerItem?.title}
            </Text>
          </ImageComponent>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default HorizontalNewsOverImageBlock;
