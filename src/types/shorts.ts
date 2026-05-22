import { MetaType } from './common';

export interface VideoShort {
  id: string;
  title: string;
  slug: string;
  thumbnail: Thumbnail | null;
  video: Video;
  likes: number;
}

interface Thumbnail {
  alt: string;
  url: string;
  height: number;
  width: number;
}

interface Video {
  url: string;
  hlsPlaybackUrl: string;
}


export type ShortType = {
  _id: string;
  id: string;
  title: string;
  slug: string;
  thumbnail: {
    url: string;
    filename: string;
    alt: string;
    sizes?: any;
  };
  video: {
    url: string;
    filename: string;
    hlsPlaybackUrl?: string;
  };
  likes: number;
  meta: MetaType;
  updatedAt: Date;
};
