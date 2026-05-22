import { ArticleBylineType } from './article';
import { LexContentType, MediaType, MetaType } from './common';

export type QuotesType = {
  _id: string;
  id: string;
  author: string;
  image: MediaType;
  position: string;
  quote: string;
  updatedAt: string;
  slug: string;
  title: string;
  categoryId: any;
  imageCaption: any;
};

export type QuoteDetailType = QuotesType & {
  contentV2: LexContentType;
  slug: string;
  createdAt: string;
  showAuthor: boolean;
  authorImage?: MediaType;
  author?: string;
  byline?: ArticleBylineType;
  readTime: number;
  likes?: number;
  bookmarks?: number;
  title: string;
  updatedAt: Date;
  meta: MetaType;
  publishedAt: Date;
  showCaption?: boolean;
  imageCaption?: string;
  language: string;
  summary: string;
};

export type QuoteListType = Pick<
  QuoteDetailType,
  | '_id'
  | 'quote'
  | 'author'
  | 'image'
  | 'position'
  | 'slug'
  | 'title'
  | 'id'
  | 'categoryId'
  | 'imageCaption'
>;
