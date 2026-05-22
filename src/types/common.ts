import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../route';
import { ArticleBylineType, ArticleCategoryType, ArticleTagType } from './article';

export enum RichTextTypeEnum {
  h1 = 'h1',
  h2 = 'h2',
  h3 = 'h3',
  h4 = 'h4',
  h5 = 'h5',
  h6 = 'h6',
  quote = 'quote',
  ul = 'ul',
  ol = 'ol',
  li = 'li',
  link = 'link',
  label = 'label',
  largeBody = 'large-body',
}

export enum StatusTypeEnum {
  approved = 'approved',
  rejected = 'rejected',
  draft = 'draft',
  published = 'published',
}

export type RichTextType = {
  type?: RichTextTypeEnum;
  children: {
    text: string;
    bold?: boolean;
  }[];
}[];

export type ImageType = {
  id: string;
  alt: string;
  path: string;
  filename: string;
  mimeType: string;
  filesize: number;
  width: number;
  height: number;
  focalX: number;
  focalY: number;
  createdAt: string;
  updatedAt: string;
  url: string;
};

export type SocialLinkType = {
  platform: string;
  url: string;
};

export type MediaType = {
  id: string;
  alt: string;
  path: string;
  caption?: string;
  captionPosition?: 'top' | 'bottom';
  filename: string;
  mimeType: string;
  filesize: number;
  width: number;
  height: number;
  focalX: number;
  focalY: number;
  createdAt: string;
  updatedAt: string;
  url: string;
  sizes?: {
    [key in 'fullHD' | 'hd' | 'md' | 'sd' | 'ld']: {
      url: string;
      filename: string;
      width: number;
      height: number;
    } | null;
  };
  cloudflareVideoId?: {
    [k: string]: any;
    playback: {
      hls: string;
      dash: string;
    };
  };
  hlsPlaybackUrl: string;
  duration?: string;
};

export type LexContentType = {
  root: BaseNodeType;
};

export type BaseNodeType = {
  type: string;
  children?: BaseNodeType[];
};

export type MetaType = {
  title: string;
  description?: string;
  keywords?: string;
  image: {
    url?: string;
    filename?: string;
    sizes: {
      [key in 'fullHD' | 'hd' | 'md' | 'sd' | 'ld']: {
        url: string;
        filename?: string;
        width: number;
        height: number;
      } | null;
    };
  };
};

export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export type NewsByCategoryType = {
  docs: Doc[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
};

export type NewsCategory = {
  _id: string;
  name: string;
  slug: string;
};

export type NewsImage = {
  _id: string;
  alt: string;
  path: string;
  filename: string;
};

export type Doc = {
  _id: string;
  slug: string;
  title: string;
  publishedAt: string;
  categoryId: NewsCategory;
  subCategoryId: NewsCategory;
  summary: string;
  image: NewsImage;
  isInPrint: boolean;
  isLiveNews: boolean;
};

export type PodcastListType = {
  docs: Podcast[];
  totalDocs: number;
  limit: number;
  totalPages: number;
  page: number;
  pagingCounter: number;
  hasPrevPage: boolean;
  hasNextPage: boolean;
  prevPage: number | null;
  nextPage: number | null;
};

export type Podcast = {
  id: string;
  title: string;
  spotifyEmbedUrl: string;
  contentV2: LexContentType;
  status: string;
  categoryId: ArticleCategoryType;
  subCategoryId?: SubCategoryType;
  slug: string;
  meta: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  interviewee: never;
  image?: MediaType;
  publishedAt?: string;
  tagIds?: ArticleTagType[];
  byline?: ArticleBylineType;
  isVideo: never;
  video: never;
  kickerText: string;
  isLiveNews: never;
  isInPrint: never;
  videoSource: never;
  youtubeEmbed: never;
  imageCaption: never;
  language?: string;
  readTime?: number;
  hasGraph?: never;
  graphPosition?: never;
  graphMode?: never;
  chartTitle?: never;
  graphData?: never;
  col1Header?: never;
  col2Header?: never;
  col3Header?: never;
  content: never;
  likes?: number;
};

export type SubCategoryType = {
  id: string;
  name: string;
  description: string;
  categoryId: ArticleCategoryType;
  slug: string;
  sortOrder: number;
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  createdAt: string;
  updatedAt: string;
};

export type YouthFestivalType = {
  leadingDistrict: { name: string; point: number; id: string }[];
  performingSchools: {
    name: string;
    place: string;
    point: number;
    id: string;
  }[];
};

export type ActivityStatus = {
  isLiked: boolean;
  likesCount: number;
  isBookmarked: boolean;
}
