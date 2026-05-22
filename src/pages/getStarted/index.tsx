import { memo, useCallback } from 'react';
import { View, ListRenderItem } from 'react-native';
import { Routes } from '@src/route';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import FullSizeSkeleton from '@src/components/loaders/fullSizeSkeleton';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import DFooter from '@src/components/dFooter';
import TopBarTrendingNews from './TopBarTrendingNews';
import SubCategory from '@src/pages/categoryPage/subCategoryListing';
import EmptyContentMessage from '@src/components/emptyContent/EmptyContentMessage.tsx';
import SubCategoryList from '@src/components/subCategoryList/index.tsx';
import ShowCategory from '@src/pages/categoryPage/ShowCategory.tsx';

// Blocks
import SpecialBlock from './SpecialBlock';
import BannerBlock from './BannerBlock';
import FeaturedNewsOverImageBlock from './FeaturedNewsOverImageBlock';
import NewsGridBlock from './NewsGridBlock';
import HeroBlock from './HeroBlock';
import TitleNewsBlock from './TitleNewsBlock';
import SidebarNewsListBlock from './SidebarNewsListBlock';
import FeaturedNewsWithThumbnails from './FeaturedNewsWithThumbnails';
import NewsListUnderImageBlock from './news-list-under-image-block';
import NewsLetterBlock from './NewsLetterBlock';
import FeaturedVideoNewsBlock from './FeaturedVideoNewsBlock';
import ArticlesAndPeriodicalsBlock from './ArticlesAndPeriodicalsBlock';
import InterviewBlock from './InterviewBlock';
import PhotoStoriesBlock from './photo-stories-block';
import ShortsBlock from './ShortsBlock';
import PodcastBlock from './podcasts';
import SpecialEventsBlockPage from './SpecialEventsBlock';
import HorizontalNewsOverImageBlock from './HorizontalNewsOverImageBlock';
import TransparentImageWithNewsBlock from './TransparentImageWithNewsBlock';
import CategoryWithImageGridBlock from './CategoryWithImageGridBlock';
import PaginatedNewsListBlock from './PaginatedNewsListBlock.tsx';
import SliderWithHighlightBlock from './SliderWithHighlightBlock/index.tsx';
import { ElectionDataBlock } from './ElectionDataBlock/index.tsx';
import ThreeCardBlock from '@src/pages/ThreeCardBlock/index.tsx';
import CategoryBreadcrumbBlock from './CategoryBreadCrumbsBlock.tsx/index.tsx';
import NewsVerticalGridView from './newsVerticalGridView';
import VisualStoriesBlock from './visual-stories-block/index.tsx';
import SideBarNewsGridBlock from './SideBarNewsGridBlock/index.tsx';
import QuotesCarouselBlock from './QuotesCarouselBlock/index.tsx';
import { useGetStarted } from './useGetStarted';
import { useStyles } from './useStyles';
import HorizontalNewsCarouselBlock from './HorizontalNewsCarouselBlock/index.tsx';
import TwoMainNewsWithVerticallyScrolledList from './TwoMainNewsWithVerticallyScrolledList/index.tsx';
import CarouselBlock from './CarouselBlock/index.tsx';
import GlobalProgressiveMovementBlock from './GlobalProgressiveMovementBlock/index.tsx';
import MultiColumnNewsBlock from './MultiColumnNewsBlock/index.tsx';
import VideoBlock from './VideoBlock/index.tsx';
import VideoGridBlock from './VideoGridBlock/index.tsx';
import FeaturedWithFourCardsBlock from './FeaturedWithFourCardsBlock/index.tsx';
import FeaturedGridLayout from './FeaturedGridLayout/index.tsx';
import SliderBannerBlock from './SliderBannerBlock/index.tsx';
import ThreeColumnNewsGridBlock from './ThreeColumnNewsGridBlock/index.tsx';
import FourColumnGridBlock from './FourColumnGridBlock/index.tsx';
import { useTranslation } from 'react-i18next';

type Props = {
  navigation: any;
  slug: string;
  header: boolean;
  fromCategory: boolean;
};

function GetStarted({
  navigation: { navigate },
  slug = 'home',
  header = true,
  fromCategory = false,
}: Props) {
  const { dataCollection, blocks, isFetching } = useGetStarted({ slug });
  const styles = useStyles();
  const { t } = useTranslation();

  const blockComponents = {
    heroBlock: HeroBlock,
    categorisedNews: NewsGridBlock,
    specialBlock: SpecialBlock,
    subscriptionLetterBlock: NewsLetterBlock,
    titleNewsBlock: TitleNewsBlock,
    // shortsBlock: ShortsBlock,
    featuredVideoNewsBlock: FeaturedVideoNewsBlock,
    newsGridBlock: NewsGridBlock,
    newsListBlock: NewsVerticalGridView,
    sidebarNewsListBlock: SidebarNewsListBlock,
    featuredNewsOverImageBlock: FeaturedNewsOverImageBlock,
    articlesAndPeriodicals: ArticlesAndPeriodicalsBlock,
    interviewBlock: InterviewBlock,
    // 'visual-stories-block': VisualStoriesBlock,
    'photo-stories-block': PhotoStoriesBlock,
    'news-list-under-image-block': NewsListUnderImageBlock,
    bannerBlock: BannerBlock,
    // podcastBlock: PodcastBlock,
    'youth-festival-block': SpecialEventsBlockPage,
    horizontalNewsOverImageBlock: HorizontalNewsOverImageBlock, //agriculture/blog
    transparentImageWithNewsBlock: TransparentImageWithNewsBlock,
    categoryWithImageGridBlock: CategoryWithImageGridBlock,
    'paginated-news-list-block': PaginatedNewsListBlock,
    sliderWithHighlightBlock: SliderWithHighlightBlock,
    'election-data-block': ElectionDataBlock,
    'three-card-block': ThreeCardBlock,
    categoryBreadcrumbBlock: CategoryBreadcrumbBlock,
    newsVerticalGridView: NewsVerticalGridView,
    sidebarNewsGridBlock: SideBarNewsGridBlock,
    quotesCarouselBlock: QuotesCarouselBlock,
    twoMainNewsWithVerticallyScrolledList: TwoMainNewsWithVerticallyScrolledList,
    carouselBlock: CarouselBlock,
    globalProgressiveMovementBlock: GlobalProgressiveMovementBlock,
    multiColumnNewsBlock: MultiColumnNewsBlock,
    videoBlock: VideoBlock,
    'video-grid-block': VideoGridBlock,
    featuredWithFourCards: FeaturedWithFourCardsBlock,
    featuredGridLayout: FeaturedGridLayout,
    horizontalNewsCarouselBlock: HorizontalNewsCarouselBlock,
    'slider-banner-block': SliderBannerBlock,
    threeColumnNewsGridBlock: ThreeColumnNewsGridBlock,
    fourColumnGridBlock: FourColumnGridBlock,
  };

  const renderItem: ListRenderItem<any> = useCallback(
    ({ item: block, index }) => {
      const BlockComponent =
        block?.blockType && blockComponents[block?.blockType as keyof typeof blockComponents];

      if (BlockComponent) {
        return (
          <View>
            <BlockComponent
              block={block}
              index={index}
              fromCategory
              navigation
              pageSlug={dataCollection?.slug}
              language={dataCollection?.slug === 'english' ? 'en' : 'te'}
            />
          </View>
        );
      }
      return null;
    },
    [blockComponents, dataCollection?.slug],
  );

  const keyExtractor = (item: any, index: number) => {
    return item?.id?.toString() || index.toString();
  };

  const edges: Edge[] | undefined = header === false ? ['right', 'left'] : ['top', 'bottom'];

  return (
    <SafeAreaView edges={edges} style={styles.container}>
      {dataCollection?.subCategories?.length && dataCollection?.name !== 'Podcasts' ? (
        <SubCategoryList listData={dataCollection?.subCategories} />
      ) : null}

      <Scroll
        homeHeader={header}
        screenName={Routes.GetStarted}
        useFlatList={true}
        data={isFetching || dataCollection?.type === 'CATEGORY' ? [] : blocks}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListEmptyComponent={
          isFetching ? (
            <FullSizeSkeleton />
          ) : dataCollection?.type === 'CATEGORY' ? (
            dataCollection?.name === 'Podcasts' ? (
              <SubCategory podcast={true} />
            ) : (
              <ShowCategory category={dataCollection} />
            )
          ) : (
            <EmptyContentMessage message={t('NO_DATA_FOUND')} />
          )
        }
        // initialNumToRender={4}
        // maxToRenderPerBatch={4}
        windowSize={35}
        // removeClippedSubviews={true}
        ListHeaderComponent={
          <View>{dataCollection?.showTrendingNews && <TopBarTrendingNews />}</View>
        }
        ListFooterComponent={<DFooter />}
      />
    </SafeAreaView>
  );
}

export default memo(GetStarted);
