import Config from 'react-native-config';
import { InterviewType } from '@src/types/interviews';
import { QuoteDetailType } from '@src/types/quotes';
import { ArticleType } from '@src/types/article';

export const fetchPageData = async (pageSlug: string, lang: string) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/pages/slug/${pageSlug}?locale=${lang}`,
      {
        method: 'GET',
        headers: {
          'Cache-Control': 'no-cache',
        },
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        console.log('Page not found');
        return null;
      } else {
        throw new Error(`Failed to fetch page data: ${response.statusText}`);
      }
    }
    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error fetching page data:', err);
    throw err;
  }
};

export const fetchSearchData = async () => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/most-searched`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (err) {
    console.log(err);
  }
};

export const fetchMedia = async ({ id }: { id: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/media/${id}`, {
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
    return respData as any;
  } catch (err) {
    throw err;
  }
};

export const fetchSearchResult = async ({
  searchQuery,
  limit,
  page,
  lang,
}: {
  searchQuery: string;
  limit: number;
  page: number;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/search?search=${searchQuery}&limit=${limit}&page=${page}&lang=${lang}`,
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

    return await response.json();
  } catch (err) {
    console.log(err);
  }
};
export const fetchTopBarData = async ({ lang }: { lang: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/globals/topbar?locale=${lang}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData;
    // return {
    //   mainNavLinks: respData?.categories || [],
    //   trendingTopics: respData?.trendingTopics?.map((item: { tags: any }) => item.tags) || [],
    //   socialLinks: respData?.socialLinks || [],
    // };
  } catch (err) {
    console.error('Error in fetchTopBarData:', err);
    return err;
  }
};

export const fetchNewsByReporter = async ({
  limit,
  page,
  slug,
  lang,
}: {
  limit: number;
  page: number;
  slug: string;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/news/author/${slug}?&limit=${limit}&page=${page}&lang=${lang}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-cache',
      },
    );

    if (!response.ok) {
      console.log(`ErroR: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error in fetchSearchResult:', err);
    return err;
  }
};

export const fetchAllBookmarks = async () => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/like-bookmark/bookmark`, {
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
    return respData as {
      data: {
        interviews: {
          data: InterviewType[];
          count: number;
        };
        quotes: {
          data: QuoteDetailType[];
          count: number;
        };
        news: {
          data: ArticleType[];
          count: number;
        };
      };
    };
  } catch (err) {
    throw err;
  }
};

export const fetchSpecialEvents = async () => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/globals/special-events`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData;
  } catch (err) {
    console.error('Error in fetchSpecialEvents:', err);
    return err;
  }
};

export const fetchInterviewsByReporter = async ({
  limit,
  page,
  slug,
  lang,
}: {
  limit: number;
  page: number;
  slug: string;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/interviews/author/${slug}?&limit=${limit}&page=${page}&lang=${lang}`,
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
    console.error('Error in fetchSearchResult:', err);
    return err;
  }
};

export const fetchQuotesByReporter = async ({
  limit,
  page,
  slug,
  lang,
}: {
  limit: number;
  page: number;
  slug: string;
  lang: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/quotes/author/${slug}?&limit=${limit}&page=${page}&lang=${lang}`,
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
    console.error('Error in fetchSearchResult:', err);
    return err;
  }
};

export const fetchGlobalCarousel = async ({ lang }: { lang: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/globals/carousel?locale=${lang}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();
    return respData;
  } catch (err) {
    console.error('Catch Error in fetchSpecialEvents:', err);
    return err;
  }
};

export const fetchFooterData = async (lang: string) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/globals/footer?locale=${lang}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`Footer API failed: ${data?.message}`);
    }

    return data;
  } catch (err) {
    console.error('Catch Error in fetchFooterData:', err);
    return err;
  }
};

export const fetchSocialsData = async (lang: string) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/globals/socials?locale=${lang}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`Footer API failed: ${data?.message}`);
    }

    return data;
  } catch (err) {
    console.error('Catch Error in fetchSocialsData:', err);
    return err;
  }
};
