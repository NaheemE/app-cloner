import { MediaType } from './common';

export type PageType = {
  id: string;
  fullTitle: string;
  layout: PageLayoutType[];
  slug: string;
  showTrendingNews: boolean;
};

export type PageLayoutType = {
  id: string;
  blockName: string;
  blockType: string;
  section: PageColumnType[];
  layoutWidth: 'container' | 'fullScreen';
};

export type PageColumnType = {
  id: string;
  width: string;
  blockType: string;
  Blocks: PageBlockType[];
};

export type PageBlockType =
  | HeroBlockType
  | FeaturedNewsWithThumbnailsType
  | SpecialBlockType
  | NewsLetterBlockType
  | TitleNewsBlockType
  | ShortsBlockType
  | FeaturedVideoNewsBlockType
  | SubCategoryWiseNewsBlockType
  | FeaturedNewsOverImageBlockType
  | VisualStoriesBlockType
  | ThreeColumnNewsGridBlockType
  | FourColumnGridBlockType;

export type PageBaseBlockType = {
  id: string;
  blockType: string;
};

export type HeroBlockType = PageBaseBlockType & {
  categories: CategoryType[];
  carousel: string[];
  carouselSettings: {
    dataSource: string;
    carousel: string[];
  };
  highlight: Partial<NewsSelectionType>;
};

export type FeaturedNewsWithThumbnailsType = PageBaseBlockType & {
  title?: string;
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  titleAlignment: 'left' | 'center' | 'right';
  subCategorySlug?: string;
};

export type SpecialBlockType = PageBaseBlockType & {
  title: string;
  limit?: number;
  categoryAndLink?: { category?: any; link?: string; id: string; page?: any }[];
};

export type CategoryType = { category: string; id: string };

export type NewsSelectionType = {
  isTrending: boolean;
  isSpecificCategory: boolean;
  isSpecificTags: boolean;
  specificCategory?: string[] | null;
  specificTags?: string[] | null;
  limit: number;
  image: boolean;
  title: boolean | string;
  summary: boolean;
  layoutAlignment: string;
};

export type NewsLetterBlockType = PageBaseBlockType & {};

export type AdvertisementBlockType = PageBaseBlockType & {
  adType: 'vertical' | 'horizontal' | 'square';
};

export type TitleNewsBlockType = PageBaseBlockType & {
  title: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  backgroundColor: string;
  textColor?: string;
};

export type ShortsBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  subCategory?: string;
};

export type FeaturedVideoNewsBlockType = PageBaseBlockType & {
  title: string;
  isTrending: boolean;
  category: string;
};

export type SubCategoryWiseNewsBlockType = PageBaseBlockType & {
  title: string;
  category: string;
  orderBy: 'latest' | 'oldest';
};

export type NewsGridBlockType = PageBaseBlockType & {
  title: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  maxColumns: number;
  limit: number;
  titleAlignment?: 'left' | 'center' | 'right';
};

export type NewsListBlockType = PageBaseBlockType & {
  title: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  maxColumns: number;
  limit: number;
  bottomText: 'category' | 'date';
};

export type SidebarNewsGridBlockType = PageBaseBlockType & {
  _id: string;
  title: string;
  showLogo?: boolean;
  category?: string;
  orderBy: 'latest' | 'oldest' | 'views';
  newsTitlePosition: 'below' | 'overlay';
  limit: number;
  showCarousal: boolean;
  carousalCategory?: string;
  carousalSubCategory?: string;
  subCategory?: string;
};

export type SidebarNewsListBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  showNumber: boolean;
};

export type FeaturedNewsOverImageBlockType = PageBaseBlockType & {
  title: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
};

export type ArticlesAndPeriodicalsBlockType = PageBaseBlockType & {
  title: string;
  limit: number;
};

export type InterviewBlockType = PageBaseBlockType & {
  title: string;
  limit: number;
};

export type VisualStoriesBlockType = PageBaseBlockType & {
  title: string;
  sortBy: 'latest' | 'oldest';
};

export type NewsListUnderImageBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
};

export type SpecialEventsBlock = PageBaseBlockType & {
  youthFestival: boolean;
  mode: 'table' | 'area' | 'line' | 'bar' | 'pie';
};

export type HorizontalNewsOverImageBlockType = PageBaseBlockType & {
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  showByline?: boolean;
};

export type TransparentImageWithNewsBlockType = PageBaseBlockType & {
  title: string;
  heroImage: string;
  backgroundImage: string;
};

export type CategoryWithImageGridBlockCard = {
  category: string;
  subCategory: string;
  image: string;
  id: string;
};

export type CategoryWithImageGridBlockType = PageBaseBlockType & {
  categories: CategoryWithImageGridBlockCard[];
};

export type SliderWithHighlightBlockType = PageBaseBlockType & {
  title: string;
  dataSource: string;
  highlights: [];
  imageTexts: [];
};

export type ThreeCardImageCardTypes = {
  image: MediaType;
  title: string;
  id: string;
};

export type ThreeCardBlockType = PageBaseBlockType & {
  imageCards: ThreeCardImageCardTypes[];
  logoCard: { logo: string; logoImage: MediaType; url: string };
  photoStoryCard: {
    backgroundImage: string;
    bgImage: MediaType;
    title: string;
    url: string;
  };
};

export type ElectionDataBlockType = PageBaseBlockType & {
  electionData: ElectionDataType;
  dataSource: string;
};

export type ElectionDataType = {
  title: string;
  link?: string;
  partyResults: {
    party: string;
    seats: number;
    color: string;
  }[];
  showPreviousYear: boolean;
  previousResults: {
    year: number;
    parties: {
      partyName: string;
      color: string;
      seats: number;
    }[];
  };
  contentWithLinks: {
    content: string;
    link?: string;
  }[];
};

export type PhotoStoriesBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  featuredStory?: string;
};

export type PodcastBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
};

export type CategoryBreadcrumbBlockType = PageBaseBlockType & {
  category: string;
};

export type QuotesCarouselBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  slidesToShow?: number;
  slidesToScroll?: number;
  showViewMore?: boolean;
};

export type QuotesType = {
  _id: string;
  id?: string;
  author: string;
  image: MediaType;
  position: string;
  quote: string;
  updatedAt: string;
  slug: string;
  title: string;
};

export type HorizontalNewsCarouselBlockType = PageBaseBlockType & {
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  autoplay?: boolean;
};

export type TwoMainNewsWithVerticallyScrolledListType = PageBaseBlockType & {
  title?: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  listLimit?: number;
  showNumber?: boolean;
  showDate?: boolean;
};

export type MultiColumnNewsBlockType = PageBaseBlockType & {
  title?: string;
  category?:
    | string
    | {
        id: string;
        name?: string;
        slug?: string;
      };
  orderBy?: 'latest' | 'oldest' | 'views';
  backgroundColor?: string;
  textColor?: string;
};

export type CarouselBlockType = PageBaseBlockType & {
  title?: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
  slidesToShow?: number;
  slidesToScroll?: number;
  showViewMore?: boolean;
};

export type FeaturedGridLayoutType = PageBaseBlockType & {
  title: string;
  category: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  limit: number;
};

export type FeaturedWithFourCardsBlockType = PageBaseBlockType & {
  title: string;
  category?: string;
  subCategory?: string;
  orderBy: 'latest' | 'oldest' | 'trending' | 'views';
  titleAlignment: 'left' | 'center' | 'right';
  layoutStyle: 'gridWithFeatured' | 'listView' | 'mixedGrid';
  limit: number;
};

export type VideoGridBlockType = PageBaseBlockType & {
  title: string;
  link1: string;
  link2: string;
};

export type GlobalProgressiveMovementBlockType = PageBaseBlockType & {
  title: string;
  featuredArticle?: {
    isSpecificCategory?: boolean;
    specificCategory?: string;
    subCategory?: string;
    isSpecificTags?: boolean;
    specificTags?: string[];
    orderBy?: 'latest' | 'oldest' | 'trending' | 'views';
    limit?: number;
  };
  youtubeLive?: {
    enabled?: boolean;
    videoId?: string;
  };
  gridArticles?: {
    limit: number;
    orderBy: 'latest' | 'oldest' | 'trending' | 'views';
    isSpecificCategory?: boolean;
    specificCategory?: string;
    subCategory?: string;
    isSpecificTags?: boolean;
    specificTags?: string[];
  };
  backgroundColor?: string;
  textColor?: string;
};

export type SliderBannerBlockType = PageBaseBlockType & {
  slides: { image: MediaType; link?: string }[];
};

export type ThreeColumnNewsGridBlockType = PageBaseBlockType & {
  leftColumn?: {
    title?: string;
    category?: string | { id?: string; _id?: string; slug?: string; name?: any };
    subCategory?: string | { id?: string; _id?: string; slug?: string; name?: any };
    orderBy?: 'latest' | 'oldest' | 'trending' | 'views';
  };
  centerColumn?: {
    title?: string;
    carouselSettings?: {
      dataSource?: 'static' | 'dynamic';
      carousel?: string[];
    };
  };
  rightColumn?: {
    title?: string;
    category?: string | { id?: string; _id?: string; slug?: string; name?: any };
    subCategory?: string | { id?: string; _id?: string; slug?: string; name?: any };
    orderBy?: 'latest' | 'oldest' | 'trending' | 'views';
  };
};

export type FourColumnGridColumnType = {
  id?: string;
  title?: string | { [key: string]: string };
  category?: string | { id?: string; _id?: string; slug?: string; name?: any };
  subCategory?: string | { id?: string; _id?: string; slug?: string; name?: any };
  orderBy?: string;
  limit?: number | string;
};

export type FourColumnGridBlockType = PageBaseBlockType & {
  columns: FourColumnGridColumnType[];
};

export type TopBarCategoriesType = { id: string; linkType: string; name: string; slug: string };

export type TopSecondaryLinksType = { label: string; link: string; id: string };

export type HomeTopBarType = {
  categories: TopBarCategoriesType[];
  createdAt: Date | string;
  globalType: string;
  id: string;
  links: TopSecondaryLinksType[];
  otherLinks: TopSecondaryLinksType[];
  secondary: string;
  updatedAt: Date | string;
};
