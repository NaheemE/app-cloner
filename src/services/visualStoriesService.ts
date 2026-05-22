import { VisualStoryType } from '@src/types/visualStory';
import { QUERY_VISUAL_STORIES, QUERY_SINGLE_VISUAL_STORY } from '@src/graphql/visualStories';
import Config from 'react-native-config';

export const fetchVisualStories = async ({
  categoryId,
  limit = 20,
  page = 1,
  sort = '-createdAt',
  cache = 'no-cache',
  lang,
}: {
  categoryId?: string;
  limit?: number;
  page?: number;
  sort?: 'createdAt' | '-createdAt';
  cache?: any;
  lang: string;
}) => {
  try {
    const response = await fetch(Config.PUBLIC_API_GRAPHQL_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: QUERY_VISUAL_STORIES({ categoryId, lang }),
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
    // console.log('==========>RESPONSE>', JSON.stringify(respData, null, 2));
    return (respData?.data?.VisualStories?.docs || []) as VisualStoryType[];
  } catch (err) {
    console.log(err);
    return [];
  }
};
export const fetchSingleVisualStory = async ({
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
        query: QUERY_SINGLE_VISUAL_STORY,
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

    return respData?.data?.VisualStories?.docs[0] as VisualStoryType;
  } catch (err) {
    console.log(err);
    throw err;
  }
};
