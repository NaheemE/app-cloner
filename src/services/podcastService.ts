import Config from 'react-native-config';
import qs from 'qs';

export const fetchPodcast = async ({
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
      `${Config.PUBLIC_API_URL}/api/podcasts?limit=${limit}&page=${page}&lang=${lang}`,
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

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Error fetching podcasts:', err);
    throw err;
  }
};

export const fetchPodcastBySlug = async ({
  slug,
  cache = 'no-cache',
}: {
  slug: string;
  cache?: RequestCache;
}) => {
  const query = {
    slug: {
      equals: slug,
    },
  };
  const stringifiedQuery = qs.stringify(
    {
      where: query,
      limit: 1,
    },
    { addQueryPrefix: true },
  );

  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/podcasts${stringifiedQuery}`, {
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

    return respData?.docs[0] || null;
  } catch (err) {
    console.error('Failed to fetch podcast:', err);
    return null;
  }
};
