import { SHORTS, SHORTS_BY_SLUG } from '@src/graphql/shorts';
import Config from 'react-native-config';
import { VideoShort } from '@src/types';

export const fetchShorts = async ({
  limit = 30,
  sort = '-createdAt',
  cache = 'no-store',
  lang = 'ml',
}: {
  limit?: number;
  sort?: 'createdAt' | '-createdAt';
  cache?: RequestCache;
  lang?: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: SHORTS({ lang }),
        variables: {
          limit,
          sort,
        },
      }),
      cache,
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return (respData?.data?.Shorts?.docs || []) as VideoShort[];
  } catch (err) {
    console.log(err);
  }
};

export const fetchShortLikeStatus = async ({ shortsId }: { shortsId: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/shorts/like-status/${shortsId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData as { isLiked: boolean; likesCount: number };
  } catch (err) {
    throw err;
  }
};

export const postShortLike = async ({
  shortsId,
  isLiked,
}: {
  shortsId: string;
  isLiked: boolean;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/shorts/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        shortsId,
        isLiked,
      }),
      credentials: 'include',
    });

    // if (!response.ok) {
    //   throw new Error('Something went wrong!');
    // }

    const respData = await response.json();
    console.log('in likeee', respData);

    return respData;
  } catch (err) {
    throw err;
  }
};

export const fetchSingleShort = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/shorts/single/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response?.json();
    return {
      currentShort: (respData?.currentShort as ShortType) || null,
      previousShort: (respData?.previousShort as ShortType) || null,
      nextShort: (respData?.nextShort as ShortType) || null,
    };
  } catch (err) {
    throw err;
  }
};

export const fetchSingleShortMetaData = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: SHORTS_BY_SLUG,
        variables: {
          slug,
        },
      }),
      cache,
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return (respData?.data?.Shorts?.docs[0] || null) as ShortType;
  } catch (err) {
    throw err;
  }
};
