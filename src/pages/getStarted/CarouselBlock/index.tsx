import { CarouselBlockType, NavigationProp } from '@src/types';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { useStyles } from './useStyles';
import { useCarousel } from './useCarousel';
import { vs } from '@src/utils';
import Carousel from 'react-native-reanimated-carousel';
import { PanGesture } from 'react-native-gesture-handler';
import { CardBottomContainer, ImageComponent } from '@src/components';
import { Routes } from '@src/route';
import { useNavigation } from '@react-navigation/native';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/TitleTag';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface CarouselBlockProps {
  block: CarouselBlockType;
  pageSlug: string;
}

const CarouselBlock = ({ block, pageSlug }: CarouselBlockProps) => {
  const styles = useStyles();
  const navigation = useNavigation<NavigationProp>();
  const { width: WIDTH } = useWindowDimensions();
  const { data, selectedLanguage } = useCarousel(block, pageSlug);
  const { t } = useTranslation();

  const RenderItem = ({ item }) => {
    return (
      <Pressable
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
        style={{ paddingRight: vs(10) }}
      >
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.newsImage} />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {item?.title}
          </Text>
          <Text style={styles.summary} numberOfLines={2}>
            {item?.summary}
          </Text>
        </View>
        <View style={{ marginLeft: vs(10) }}>
          <CardBottomContainer date={item?.publishedAt} article={item} />
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <NewsTitle
        title={block?.title?.toUpperCase() ?? ''}
        showViewMore={block?.showViewMore}
        moreText={t('VIEW_MORE')}
        onMorePress={() =>
          navigation.navigate(Routes.Category, {
            slug: data[0]?.categoryId?.slug,
            title: data[0]?.categoryId?.name?.[selectedLanguage],
          })
        }
      />

      <Carousel
        data={data}
        renderItem={({ item, index }) => <RenderItem item={item} />}
        width={WIDTH * 0.8}
        style={{ width: '100%' }}
        autoPlay
        autoPlayInterval={4000}
        height={vs(330)}
        loop
        onConfigurePanGesture={(panGesture: PanGesture) => {
          panGesture.activeOffsetX([-10, 10]);
        }}
      />
    </View>
  );
};

export default CarouselBlock;
