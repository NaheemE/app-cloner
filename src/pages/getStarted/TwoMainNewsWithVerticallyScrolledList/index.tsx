import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { useStyles } from './useStyles';
import { useTwoMainNews } from './useTwoMainNews';
import { NavigationProp, TwoMainNewsWithVerticallyScrolledListType } from '@src/types';
import { vs } from '@src/utils';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import Carousel from 'react-native-reanimated-carousel';
import { PanGesture } from 'react-native-gesture-handler';
import { CardBottomContainer, ImageComponent } from '@src/components';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface TwoMainNewsWithVerticalScrolledListBlockProps {
  block: TwoMainNewsWithVerticallyScrolledListType;
  pageSlug: string;
}

const TwoMainNewsWithVerticallyScrolledList = ({
  block,
  pageSlug,
}: TwoMainNewsWithVerticalScrolledListBlockProps) => {
  const styles = useStyles();
  const navigation = useNavigation<NavigationProp>();
  const { width: WIDTH } = useWindowDimensions();
  const translateY = useSharedValue<number>(0);
  const { data } = useTwoMainNews(block, pageSlug, translateY);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const RenderItem = ({ item }: { item: any }) => {
    return (
      <Pressable
        style={{ flex: 1 }}
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
      >
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.newsImage} />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={3}>
            {item?.title}
          </Text>
        </View>
        <View style={styles.bottomContainer}>
          <CardBottomContainer date={item?.publishedAt} article={item} />
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Carousel
        data={data.slice(0, 2)}
        renderItem={({ item }) => <RenderItem item={item} />}
        width={WIDTH - vs(20)}
        autoPlay
        autoPlayInterval={4000}
        height={vs(340)}
        onConfigurePanGesture={(panGesture: PanGesture) => {
          panGesture.activeOffsetX([-10, 10]);
        }}
        style={{ marginBottom: vs(10) }}
      />
      <View style={styles.seperator} />
      <View style={{ overflow: 'hidden', paddingTop: vs(10) }}>
        <Animated.View style={[animatedStyles, { height: vs(240) }]}>
          {[...data.slice(2), ...data.slice(2)].map((item, index) => {
            const actualIndex = (index % data.slice(2).length) + 1;
            return (
              <Pressable
                style={{ marginLeft: vs(5), height: vs(120) }}
                onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
                key={`${item?._id}-${index}`}
              >
                <View style={styles.numberBadgeWrapper}>
                  <Text style={{ ...styles.title, fontSize: vs(15) }}>
                    {actualIndex < 10 ? `0${actualIndex}` : actualIndex}
                  </Text>
                </View>
                <Text style={{ ...styles.title, fontSize: vs(16) }} numberOfLines={3}>
                  {item?.title}
                </Text>
              </Pressable>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
};

export default TwoMainNewsWithVerticallyScrolledList;
