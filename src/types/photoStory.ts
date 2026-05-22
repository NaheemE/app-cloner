import { MediaType, MetaType } from './common';

export type PhotoStoryType = {
  id: string;
  slug: string;
  title: string;
  content: string;
  thumbnail: MediaType;
  mediaItems: {
    id: string;
    media: MediaType;
    caption: string;
    showPhotographerInfo: boolean;
    photographer: {
      _id: string;
      fullName: string;
      profilePicture: {
        filename: string;
        alt: string;
      };
    };
  }[];
  createdAt: Date;
  updatedAt: Date;
  meta: MetaType;
};

export type PhotoStoryListType = {
  docs: PhotoStoryType[],
  totalDocs: number,
};

export type PhotogrpaherPhotosType = {
  photographer: {
    firstName: string;
    lastName: string;
    role: string;
    email: string;
    profilePicture: {
      filename: string;
    };
  };
  totalDocs: number;
  results: Photo[];
  message: string;
};

export type Photo = {
  id: string;
  _id: string;
  date: string;
  media: MediaType;
  caption: string;
};
