import Config from 'react-native-config';
import { QUERY_INTERVIEWS } from '@src/graphql/interviews';
import { InterviewType } from '@src/types/interviews';
import { store } from '@src/slice/store';

export const fetchInterviews = async ({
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
        query: QUERY_INTERVIEWS({ lang }),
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
    return (respData?.data?.Interviews?.docs || []) as InterviewType[];
  } catch (err) {
    console.log(err);
    return [];
  }
};

export const fetchSingleDetailInterview = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/interviews/slug/${slug}`, {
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
    // console.log(respData);

    return (respData?.data || null) as InterviewType;
  } catch (err) {
    throw err;
  }
};

export const fetchInterviewsList = async ({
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
      `${Config.PUBLIC_API_URL}/api/v1/interviews/all?limit=${limit}&page=${page}&lang=${lang}`,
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
