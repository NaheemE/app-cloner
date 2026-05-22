import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { vs } from '@src/utils/scale';
import { PhotoStoriesBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { usePhotoStoriesBlock } from './usePhotoStoriesBlock';
import NewsTitle from '@src/components/newsTitle';
import { ImageComponent } from '@src/components';
import LinearGradient from 'react-native-linear-gradient';
import { Routes } from '@src/route';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const { width } = Dimensions.get('window');

export default function PhotoStoriesBlock({ block }: { block: PhotoStoriesBlockType }) {
  const { highlight, stories, onStoryPress, navigation } = usePhotoStoriesBlock({
    block,
  });
  const styles = useStyles();
  const { t } = useTranslation();

  if (!highlight || stories.length === 0) {
    return null;
  }

  const renderStories = ({ item }: { item: any }) => {
    return (
      <View style={styles.carouselCard}>
        <ImageComponent
          source={{ uri: imageUriSelector(item?.image || item?.thumbnail) }}
          style={styles.carouselImage}
          resizeMode="cover"
          isBackground
        >
          <LinearGradient colors={['rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0.1)']} style={{ flex: 1 }}>
            <View style={styles.gradientWrapper}>
              <View style={styles.carouselImageContainer}>
                <Text style={styles.titleText} numberOfLines={3}>
                  {item?.title}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.viewMoreWrapper}
                activeOpacity={0.7}
                onPress={() => onStoryPress(item.slug)}
              >
                <Text style={styles.viewMoreText}>{t('VIEW_MORE')}</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </ImageComponent>
      </View>
    );
  };

  return (
    <View style={styles.main}>
      <NewsTitle
        title={block?.title}
        showViewMore
        moreText={t('VIEW_MORE')}
        onMorePress={() => navigation.navigate(Routes.Gallery)}
      />
      <TouchableOpacity activeOpacity={0.9} onPress={() => onStoryPress(highlight?.slug)}>
        <ImageComponent
          source={{ uri: imageUriSelector(highlight?.image || highlight?.thumbnail) }}
          style={styles.imgBg}
          isBackground
        >
          <LinearGradient colors={['rgba(0, 0, 0, 0.6)', 'rgba(0, 0, 0, 0.2)']} style={{ flex: 1 }}>
            <View style={styles.gradientWrapper}>
              <Text style={styles.titleText}>{highlight?.title}</Text>
              <Text style={styles.content} numberOfLines={5}>
                {highlight?.content}
              </Text>
            </View>
          </LinearGradient>
        </ImageComponent>
      </TouchableOpacity>
      <View style={styles.carouselWrapper}>
        <Carousel
          width={width - vs(15)}
          height={vs(225)}
          data={stories}
          loop
          autoPlay
          autoPlayInterval={3500}
          scrollAnimationDuration={800}
          mode="parallax"
          modeConfig={{
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: vs(45),
          }}
          renderItem={renderStories}
        />
      </View>
    </View>
  );
}
