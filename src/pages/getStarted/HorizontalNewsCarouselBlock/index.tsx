import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { PanGesture } from 'react-native-gesture-handler';
import { useNavigation, useTheme } from '@react-navigation/native';
import { useStyles } from './useStyles';
import { useHorizontalNewsCarousel } from './useHorizontalNewsCarousel';
import { ImageComponent } from '@src/components';
import { CustomTheme, vs } from '@src/utils';
import { HorizontalNewsCarouselBlockType, NavigationProp } from '@src/types';
import { Routes } from '@src/route';
import { useSharedValue } from 'react-native-reanimated';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface HorizontalNewsCarouselBlockProps {
  block: HorizontalNewsCarouselBlockType;
  pageSlug: string;
}

const HorizontalNewsCarouselBlock = ({ block, pageSlug }: HorizontalNewsCarouselBlockProps) => {
  const styles = useStyles();
  const { data } = useHorizontalNewsCarousel(block, pageSlug);
  const { width: WIDTH } = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();
  const progress = useSharedValue<number>(0);
  const { colors } = useTheme() as CustomTheme;

  const RenderItem = ({ item, index }: any) => {
    return (
      <Pressable
        key={index}
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
        style={styles.itemContainer}
      >
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.imageStyle} />
        <View style={styles.leftDiv}>
          <Text style={styles.titleText} numberOfLines={3}>
            {item?.title}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={{ marginVertical: vs(10) }}>
      <Carousel
        data={data}
        renderItem={({ item, index }) => <RenderItem item={item} />}
        width={WIDTH - vs(20)}
        autoPlay
        autoPlayInterval={4000}
        height={vs(120)}
        onConfigurePanGesture={(panGesture: PanGesture) => {
          panGesture.activeOffsetX([-10, 10]);
        }}
        onProgressChange={(offsetProgress, absoluteProgress) => {
          progress.value = absoluteProgress;
        }}
      />
      <Pagination.Basic
        progress={progress}
        data={data}
        dotStyle={{ backgroundColor: colors.border, borderRadius: vs(20) }}
        containerStyle={{ columnGap: vs(10) }}
        activeDotStyle={{ backgroundColor: colors.primaryBlue }}
        size={vs(12)}
      />
    </View>
  );
};

export default HorizontalNewsCarouselBlock;
