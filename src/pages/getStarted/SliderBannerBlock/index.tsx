import { Pressable, useWindowDimensions, View } from 'react-native';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { interpolate, useSharedValue } from 'react-native-reanimated';
import { useTheme } from '@react-navigation/native';
import { useStyles } from './useStyles';
import { useSliderBannerBlock } from './useSliderBannerBlock';
import { ImageComponent } from '@src/components';
import { CustomTheme, inAppBrowser, vs } from '@src/utils';
import { SliderBannerBlockType } from '@src/types';
import { PanGesture } from 'react-native-gesture-handler';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface SliderBannerBlockProps {
  block: SliderBannerBlockType;
}

const SliderBannerBlock = ({ block }: SliderBannerBlockProps) => {
  const styles = useStyles();
  const { data } = useSliderBannerBlock({ block });
  const { width: WIDTH } = useWindowDimensions();
  const progress = useSharedValue<number>(0);
  const { colors } = useTheme() as CustomTheme;

  const customAnimation = (value: number) => {
    'worklet';
    const zIndex = interpolate(value, [-1, 0, 1], [10, 20, 30]);
    const opacity = interpolate(value, [-1, 0, 1], [0, 1, 0]);
    return { zIndex, opacity };
  };

  const RenderItem = ({ item }: { item: any }) => {
    return (
      <Pressable
        onPress={() => (item?.link ? inAppBrowser(item?.link) : undefined)}
        style={styles.itemContainer}
      >
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.imageStyle} />
      </Pressable>
    );
  };

  if (!data || data.length === 0) return null;

  return (
    <View style={styles.container}>
      <Carousel
        data={data}
        renderItem={({ item }) => <RenderItem item={item} />}
        width={WIDTH - vs(20)}
        height={vs(240)}
        autoPlay
        autoPlayInterval={3000}
        customAnimation={customAnimation}
        onProgressChange={progress}
        loop
        onConfigurePanGesture={(panGesture: PanGesture) => {
          panGesture.activeOffsetX([-10, 10]);
        }}
      />
      <Pagination.Basic
        progress={progress}
        data={data}
        dotStyle={{ backgroundColor: colors.border, borderRadius: vs(20) }}
        containerStyle={{ columnGap: vs(10), bottom: '15%' }}
        activeDotStyle={{ backgroundColor: colors.primaryBlue }}
        size={vs(10)}
      />
    </View>
  );
};

export default SliderBannerBlock;
