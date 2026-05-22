import { ArticleType } from './article';

export type ArticleListType = Pick<
  ArticleType,
  | 'id'
  | 'slug'
  | 'title'
  | 'summary'
  | 'isTrending'
  | 'image'
  | 'categoryId'
  | 'subCategoryId'
  | 'likes'
  | 'publishedAt'
  | 'tagIds'
  | 'views'
  | 'focusPosition'
  | 'byline'
  | 'updatedAt'
  | 'isLiveNews'
  | 'isInPrint'
  | 'readTime'
>;

export type NewsList = {
  id: string;
  title: any;
  content: any;
  isTrending: boolean;
  image: any;
  categoryId: any[];
  createdBy: { firstName: string; lastName: string };
  likes: number;
  publishedAt: string;
  summary: string;
  tagIds: any[];
  views: number;
};
