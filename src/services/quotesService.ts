import Config from 'react-native-config';
import { QUERY_QUOTES } from '@src/graphql/quotes';
import { QuoteDetailType, QuotesType } from '@src/types/quotes';
import { store } from '@src/slice/store';

export const fetchQuotes = async ({
  limit = 10,
  sort = '-createdAt',
  cache = 'no-store',
  lang,
}: {
  limit?: number;
  sort?: 'createdAt' | '-createdAt';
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
        query: QUERY_QUOTES({ lang }),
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
    return (respData?.data?.Quotes?.docs || []) as QuotesType[];
  } catch (err) {
    console.log(err);
  }
};

export const fetchSingleDetailQuote = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/quotes/slug/${slug}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache,
    });

    // if (!response.ok) {
    //   throw new Error(`Error: ${response.statusText}`);
    // }

    const respData = await response.json();

    return (respData?.data || null) as QuoteDetailType;
  } catch (err) {
    throw err;
  }
};

export const fetchQuotesList = async ({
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
      `${Config.PUBLIC_API_URL}/api/v1/quotes/article-periodicals?limit=${limit}&page=${page}&lang=${lang}`,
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

    const respData = await response.json();
    return respData;
  } catch (err) {
    console.error('Error:', err);
    return err;
  }
};
