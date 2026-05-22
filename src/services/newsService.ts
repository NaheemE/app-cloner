import { ArticleListType } from '@src/types/type';
import { NEWS, NEWS_WITH_BYLINE } from '@src/graphql/news';
import { ArticleBookmarkType, ArticleCommentType, ArticleType } from '@src/types/article';
import Config from 'react-native-config';

export const fetchNews = async ({
  categoryId,
  subCategoryId,
  limit = 10,
  sort = '-publishedAt',
  cache = 'no-cache',
  isTrending,
  withByline = false,
  language,
}: {
  categoryId?: string;
  subCategoryId?: string;
  limit?: number;
  sort?: 'publishedAt' | '-publishedAt' | '-trendingPosition' | 'trendingPosition' | '-views';
  cache?: RequestCache;
  isTrending?: boolean;
  withByline?: boolean;
  language?: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: withByline
          ? NEWS_WITH_BYLINE({ categoryId, subCategoryId, isTrending, language })
          : NEWS({ categoryId, subCategoryId, isTrending, language }),
        variables: {
          limit,
          sort,
        },
      }),
      cache,
    });
    // console.log("----------",response);

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return (respData?.data?.allNews?.docs || []) as ArticleListType[];
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const fetchSingleDetailNews = async ({
  slug,
  cache = 'no-cache',
  token,
}: {
  slug: string;
  cache?: RequestCache;
  token?: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_URL + `/api/v1/news/slug/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache,
    });
    if (!response.ok) {
      throw Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();

    return (respData?.data || null) as ArticleType;
  } catch (err) {
    console.error('inside fetch single detail news', err);
  }
};

export const fetchNewsByCategory = async ({
  categoryId,
  limit,
  cache = 'no-cache',
}: {
  categoryId: string;
  limit: number;
  cache?: RequestCache;
}): Promise<ArticleListType[]> => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: NEWS({ categoryId }),
        variables: {
          limit,
        },
      }),
      cache,
    });
    const respData = await response.json();
    return (respData?.data?.allNews?.docs || []) as ArticleListType[];
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const fetchNewsByTag = async ({
  tagSlug,
  limit,
  page,
  lang,
}: {
  tagSlug: string;
  limit: number;
  page: number;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/news/tag/${tagSlug}?limit=${limit}&page=${page}&lang=${lang}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-cache',
      },
    );

    // console.log("response: ", response);
    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();

    return respData;
  } catch (err) {
    console.error('Error:', err);
    return err;
  }
};

export const fetchNewsBySubCategory = async ({
  subCategorySlug,
  limit,
  page,
  cache = 'no-cache',
  language,
}: {
  subCategorySlug: string;
  limit: number;
  page: number;
  cache?: RequestCache;
  language?: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/news/sub-category/${subCategorySlug}?limit=${limit}&page=${page}&lang=${language}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache,
      },
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (err) {
    console.error('Error:', err);
    return err;
  }
};

export const postNewsLike = async ({
  newsId,
  type,
  isLiked,
}: {
  newsId: string;
  isLiked: boolean;
  type: 'news' | 'quotes' | 'interviews';
}) => {
  try {
    // console.log({
    //   contentId: newsId,
    //   contentType: type,
    //   isLiked,
    // });

    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/like-bookmark/like`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contentId: newsId,
        contentType: type,
        isLiked,
      }),
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData;
  } catch (err) {
    throw err;
  }
};

export const fetchNewsActivityStatus = async ({
  newsId,
  contentType,
}: {
  newsId: string;
  contentType: 'quotes' | 'interviews' | 'news';
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/${contentType}/activity-status/${newsId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      },
    );

    if (!response.ok) {
      // console.log('Inside fetchActivityStatus error', response);
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    // console.log('activity status data', respData);
    return respData as {
      isLiked: boolean;
      likesCount: number;
      isBookmarked: boolean;
    };
  } catch (err) {
    throw err;
  }
};

export const postNewsBookmark = async ({
  newsId,
  type,
  isBookmarked,
}: {
  newsId: string;
  type: 'news' | 'quotes' | 'interviews';
  isBookmarked: boolean;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/like-bookmark/bookmark`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contentId: newsId,
        contentType: type,
        isBookmarked,
      }),
      credentials: 'include',
    });
    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData;
  } catch (err) {
    throw err;
  }
};

export const fetchNewsComments = async ({
  newsId,
  limit = 10,
  page = 1,
  sortBy = 'latest',
}: {
  newsId: string;
  limit?: number;
  page?: number;
  sortBy?: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/users/news-comments/${newsId}?limit=${limit}&page=${page}&sortBy=${sortBy}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      },
    );

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData as { totalDocs: number; comments: ArticleCommentType[] };
  } catch (err) {
    throw err;
  }
};

export const postNewsComment = async ({
  newsId,
  comment,
  parentComment,
}: {
  newsId: string;
  comment: string;
  parentComment?: string;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/users/news-comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        newsId,
        comment,
        ...(parentComment && { parentComment }),
      }),
      credentials: 'include',
    });
    // console.log(response);

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData as { comment: ArticleCommentType };
  } catch (err) {
    throw err;
  }
};

export const fetchUserBookmarks = async () => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/news/user-bookmark`, {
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
    return respData as { bookmarks: ArticleBookmarkType[] };
  } catch (err) {
    throw err;
  }
};

export const fetchRelatedNews = async ({
  slug,
  limit,
  cache = 'no-cache',
}: {
  slug: string;
  limit: number;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/news/related?slug=${slug}&limit=${limit}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache,
      },
    );

    if (!response.ok) {
      throw Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return (respData?.data || []) as ArticleType[];
  } catch (err) {
    // console.error('Error:', err);
    return [] as ArticleType[];
  }
};

export const fetchNewsByIds = async ({ newsIds }: { newsIds: string[] }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/news/by-ids`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ newsIds }),
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData?.newsList as ArticleListType[];
  } catch (err) {
    throw err;
  }
};

// lates news list page -> fetch all latest news with pagination.
export const fetchLatestNews = async ({
  limit,
  page,
  lang,
}: {
  limit: number;
  page: number;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/news/latest?limit=${limit}&page=${page}&lang=${lang}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-cache',
      },
    );

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (err) {
    console.error('Error in fetchingLatestNews:', err);
    return err;
  }
};

export const fetchNewsById = async (newsID: string) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/news/newsid/${newsID}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error('Something went wrong!');
    }

    const respData = await response.json();
    return respData?.news as ArticleListType;
  } catch (err) {
    throw err;
  }
};

export const fetchTrendingNewsAPI = async ({ language }: { language: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/blocks/trending`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        language,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const data = await response.json();

    return data?.data;
  } catch (err) {
    console.error('Error:', err);
    return err;
  }
};

export const fetchConditionalNewsAPI = async ({
  block,
  pageSlug,
  limit,
  lang,
}: {
  block: any;
  pageSlug: string;
  limit?: number;
  lang?: string;
}) => {
  limit && (block.limit = limit);

  // Normalize category and subCategory to IDs if they're objects
  const normalizedBlock = {
    ...block,
    category:
      typeof block?.category === 'object' && block?.category !== null
        ? block.category.id || block.category._id || block.category
        : block?.category,
    subCategory:
      typeof block?.subCategory === 'object' && block?.subCategory !== null
        ? block.subCategory.id || block.subCategory._id || block.subCategory
        : block?.subCategory,
  };

  try {
    // Generate itemIndex from block id or create a unique identifier from block properties
    const itemIndex =
      block?.id ||
      block?._id ||
      `${block?.blockType || 'block'}_${block?.category || ''}_${
        block?.subCategory || ''
      }_${pageSlug}`.replace(/[^a-zA-Z0-9_]/g, '_');
    const blockType = block?.blockType;

    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/blocks/news`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        block: normalizedBlock,
        pageSlug,
        itemIndex,
        blockType,
        lang,
      }),
    });

    const data = await response.json();
    return data?.data;
  } catch (err) {
    console.log('Error in fetchConditionalNewsAPI', err);
    return [];
  }
};

export const fetchPaginatedNews = async ({
  categoryId,
  subCategoryId,
  isTrending,
  limit = 10,
  sort = '-publishedAt',
  cache = 'no-cache',
  lang,
}: {
  categoryId?: string;
  subCategoryId?: string;
  isTrending?: boolean;
  limit?: number;
  sort?: 'publishedAt' | '-publishedAt' | '-trendingPosition' | '-views';
  cache?: RequestCache;
  lang: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: NEWS({ categoryId, subCategoryId, isTrending, language: lang }),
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
    return { data: respData?.data?.allNews };
  } catch (err) {
    // return [];
  }
};
