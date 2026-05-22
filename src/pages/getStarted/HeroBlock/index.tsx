import { View, Text, FlatList, Pressable, TouchableOpacity, Dimensions } from 'react-native';
import ImageComponent from '@src/components/Image';
import { vs } from '@src/utils/scale';
import FullSizeSkeleton from '@src/components/loaders/fullSizeSkeleton';
import { Routes } from '@src/route';
import TitleTag from '@src/components/TitleTag';
import { HeroBlockType } from '@src/types/page';
import { ArticleListType } from '@src/types/type';
import { useStyles } from './useStyles';
import CategoryTimeContainer from '@src/components/CategoryTimeContainer/CategoryTimeContainer';
import CardBottomContainer from '@src/components/CardBottomContainer/CardBottomContainer';
import { useHeroBlock } from './useHeroBlock';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { useSharedValue } from 'react-native-reanimated';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';
import LinearGradient from 'react-native-linear-gradient';
import { PanGesture } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { NavigationProp } from '@src/types';

const HighlightNewsCard = ({
  item,
  styles,
  navigation,
}: {
  item: ArticleListType;
  styles: ReturnType<typeof useStyles>;
  navigation: NavigationProp;
}) => {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => navigation.push(Routes.DetailsPage, { slug: item?.slug })}
      style={styles.newsCardContainer}
    >
      <CategoryTimeContainer categoryId={item?.categoryId} subCategoryId={item?.subCategoryId} />
      <View style={styles.middleContainer}>
        <View style={styles.imgContainer}>
          <ImageComponent
            source={{ uri: imageUriSelector(item?.image) }}
            style={styles.newsCardImage}
          />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.newsCardTitle} numberOfLines={3}>
            {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {item?.title}
          </Text>
        </View>
      </View>
      <CardBottomContainer readTime={Number(item?.readTime)} article={item} />
    </Pressable>
  );
};

const CarouselCard = ({
  item,
  styles,
  navigation,
}: {
  item: any;
  styles: ReturnType<typeof useStyles>;
  navigation: NavigationProp;
}) => {
  return (
    <TouchableOpacity
      style={{ paddingHorizontal: vs(5) }}
      activeOpacity={0.6}
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
    >
      <ImageComponent
        isBackground={true}
        source={{ uri: imageUriSelector(item?.image) }}
        style={styles.carouselImgWrapper}
      >
        <LinearGradient
          colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.7)']}
          style={styles.gradientWrapper}
        >
          <View style={{ padding: vs(10) }}>
            <CategoryTimeContainer
              categoryId={item?.categoryId}
              subCategoryId={item?.subCategoryId}
              categoryTextColor={'#fff'}
            />
            <Text style={styles.invertedTitle} numberOfLines={3}>
              {item?.title}
            </Text>
          </View>
        </LinearGradient>
      </ImageComponent>
    </TouchableOpacity>
  );
};

export default function HeroBlock({ block, pageSlug }: { block: HeroBlockType; pageSlug: string }) {
  const { data, highLightData, loading, navigation } = useHeroBlock({ block, pageSlug });
  const styles = useStyles();
  const progress = useSharedValue<number>(0);
  const { width } = Dimensions.get('window');
  const { colors } = useTheme() as CustomTheme;

  return (
    <View style={styles.carouselContainer}>
      {loading ? (
        <FullSizeSkeleton />
      ) : (
        <>
          <Carousel
            width={width}
            height={vs(250)}
            data={data}
            onProgressChange={progress}
            loop
            autoPlay
            autoPlayInterval={3500}
            scrollAnimationDuration={800}
            mode="parallax"
            modeConfig={{
              parallaxScrollingScale: 0.9,
              parallaxScrollingOffset: vs(50),
            }}
            renderItem={({ item }) => (
              <CarouselCard item={item} styles={styles} navigation={navigation} />
            )}
            style={styles.carouselImgWrapper}
            onConfigurePanGesture={(panGesture: PanGesture) => {
              panGesture.activeOffsetX([-10, 10]);
            }}
          />
          <Pagination.Basic
            progress={progress}
            data={data}
            dotStyle={{ borderRadius: vs(10), backgroundColor: colors.border }}
            containerStyle={{ gap: vs(5), marginVertical: vs(10) }}
            activeDotStyle={{ backgroundColor: colors.primaryBlue }}
          />
          <FlatList
            data={highLightData}
            renderItem={({ item }) => (
              <HighlightNewsCard item={item} styles={styles} navigation={navigation} />
            )}
            keyExtractor={(item) => item?.id}
            scrollEnabled={false}
            contentContainerStyle={{
              paddingHorizontal: vs(10),
              gap: vs(10),
              paddingVertical: vs(10),
            }}
          />
          <View style={styles.separatorLine} />
        </>
      )}
    </View>
  );
}
