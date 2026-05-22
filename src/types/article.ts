import { AdminType } from './admin';
import { LexContentType, MediaType, MetaType, RichTextType, StatusTypeEnum } from './common';
import { SpecialEventsBlock } from './page';
import { UserType } from './user';

export type ArticleType = {
  _id?: string;
  id: string;
  thumbnail: string;
  slug: string;
  title: string;
  region?: string;
  content: RichTextType;
  contentV2: LexContentType;
  summary: string;
  image: MediaType;
  categoryId: ArticleCategoryType;
  subCategoryId: ArticleSubCategoryType;
  tagIds: ArticleTagType[];
  isTrending: boolean;
  publishedAt: string;
  status: StatusTypeEnum;
  trendingPosition: number;
  views: number;
  likes: number;
  comments: [];
  createdAt: Date;
  updatedAt: Date;
  meta: MetaType;
  showComments?: string;
  reportedBy?: AdminType;
  readTime?: string;
  kickerText?: string;
  byline?: ArticleBylineType;
  imageCaption?: string;
  focusPosition?: string;
  isVideo?: boolean;
  video?: MediaType;
  videoSource?: 'upload' | 'youtube';
  youtubeEmbed?: string;
  isLiveNews?: boolean;
  isInPrint?: boolean;
  hasGraph?: boolean;
  graphPosition?: 'top' | 'bottom';
  graphMode?: SpecialEventsBlock['mode'];
  chartTitle?: string;
  graphData?: { data: { name: string; point: string | number }[] };
  col1Header?: string;
  col2Header?: string;
  col3Header?: string;
  language: string;
  interviewee: never;
  spotifyEmbedUrl: never;
};

export type ArticleTagType = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  meta: MetaType;
};

export type ArticleCategoryType = {
  id: string;
  name: {
    [key: string]: string;
  };
  slug: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
  subCategories: ArticleSubCategoryType[];
  meta: MetaType;
  image?: any;
  description?: string;
  isSpecialCategory?: boolean;
};

export type ArticleSubCategoryType = {
  id: string;
  name: { [key: string]: string };
  slug: string;
  categoryId: ArticleSubCategoryType;
  createdAt: string;
  updatedAt: string;
  meta: MetaType;
};

export type ArticleCommentType = {
  id: string;
  comment: string;
  newsId: string;
  createdAt: Date;
  replyComments: ArticleCommentType[];
  parentComment?: string;
  user: UserType;
};
export type ArticleBookmarkType = {
  _id: string;
  newsId: ArticleType;
  createdAt: string;
};

export type ArticleBylineType = {
  id: string;
  name: string;
  slug: string;
  image: MediaType;
};
