import Config from 'react-native-config';
import { QUERY_PHOTO_STORIES } from '@src/graphql/photoStories';
import { PhotogrpaherPhotosType, PhotoStoryType } from '@src/types/photoStory';

export const fetchPhotoStories = async ({
  categoryId,
  limit = 10,
  page = 1,
  sort = '-createdAt',
  cache = 'no-cache',
  featured,
  lang,
}: {
  categoryId?: string;
  limit?: number;
  page?: number;
  sort?: 'createdAt' | '-createdAt';
  cache?: RequestCache;
  featured?: string;
  lang: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: QUERY_PHOTO_STORIES({ categoryId, featured, lang }),
        variables: {
          limit,
          page,
          sort,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return {
      docs: (respData?.data?.PhotoStories?.docs || []) as PhotoStoryType[],
      totalDocs: respData?.data?.PhotoStories?.totalDocs || 0,
    };
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const fetchSinglePhotoStory = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_URL + `/api/v1/photo-stories/single/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData?.photoStory as PhotoStoryType;
  } catch (err) {
    throw err;
  }
};

export const fetchSinglePhotographerPhotos = async ({
  slug,
  limit = 10,
  page = 1,
}: {
  slug: string;
  limit?: number;
  page?: number;
}) => {
  console.log(
    Config.PUBLIC_API_URL +
      `/api/v1/photo-stories/photographer/${slug}?limit=${limit}&page=${page}`,
  );

  try {
    const response = await fetch(
      Config.PUBLIC_API_URL +
        `/api/v1/photo-stories/photographer/${slug}?limit=${limit}&page=${page}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData as PhotogrpaherPhotosType;
  } catch (err) {
    console.log(err);
    throw err;
  }
};

export const fetchPhotoStory = async ({ id }: { id: string }) => {
  try {
    const response = await fetch(Config.PUBLIC_API_URL + `/api/photo-stories/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData as PhotoStoryType;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
