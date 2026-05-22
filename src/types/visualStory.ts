import { MetaType } from './common';

export type VisualStoryType = {
  id: string;
  title: string;
  slug: string;
  content: string;
  thumbnail: {
    url: string;
    filename: string;
    alt: string;
    sizes?: any;
  };
  mediaItems: {
    id: string;
    media: { url: string; filename: string };
    title: string;
    caption: string;
  }[];
  createdAt: Date;
  updatedAt: Date;
  meta: MetaType;
};
