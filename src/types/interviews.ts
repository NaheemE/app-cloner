import { ArticleBylineType, ArticleTagType } from './article';
import { LexContentType, MediaType, MetaType, RichTextType } from './common';

export type InterviewType = {
  _id: string;
  id: string;
  image: MediaType;
  title: string;
  summary: string;
  contentV2: LexContentType;
  interviewee: string;
  interviewer: string;
  role: string;
  updatedAt: Date;
  createdAt: Date;
  slug: string;
  readTime: number;
  byline?: ArticleBylineType;
  likes?: number;
  bookmarks?: number;
  meta: MetaType;
  publishedAt: Date;
  showCaption?: boolean;
  imageCaption?: string;
  categoryId: InterviewCategoryType;
  subCategoryId?: any;
  spotifyEmbedUrl: never;
  tagIds?: ArticleTagType[];
  isVideo?: boolean;
  video?: MediaType;
  kickerText?: string;
  isLiveNews?: boolean;
  isInPrint?: boolean;
  videoSource?: 'upload' | 'youtube';
  youtubeEmbed?: string;
  language?: string;
  hasGraph?: never;
  graphPosition?: never;
  graphMode?: never;
  chartTitle?: never;
  graphData?: never;
  col1Header?: never;
  col2Header?: never;
  col3Header?: never;
  content?: RichTextType;
};

export type InterviewListType = Pick<
  InterviewType,
  '_id' | 'title' | 'interviewee' | 'summary' | 'image' | 'slug' | 'role'
>;

export type Interview = {
  _id: string;
  title: string;
  interviewee: string;
  summary: string;
  image: InterviewImage;
  slug: string;
};

export type InterviewImage = {
  _id: string;
  alt: string;
  path: string;
  filename: string;
};

type InterviewCategoryType = {
  id: string;
  name: string;
  slug: string;
};
