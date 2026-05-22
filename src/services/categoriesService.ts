import { DEFAULT_LANGUAGE } from '@src/data';
import { ArticleCategoryType, ArticleSubCategoryType } from '../types/article';
import Config from 'react-native-config';

export const fetchAllCategoriesWitSubCategories = async (lang?: string) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/categories/list?lang=${lang}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-cache',
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (err) {
    console.error('Error in fetchAllCategoriesWitSubCategories:', err);
    throw err;
  }
};
export const fetchSpecialCategories = async () => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/categories?where[isSpecialCategory][equals]=true`,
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
    return (respData?.docs || []) as ArticleCategoryType[];
  } catch (err) {
    console.log(err);
  }
};

// fetch sub category by ID
export const fetchSubCategorieByID = async ({ id }: { id: string }) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/categories/categoryid/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.statusText}`);
    }

    const respData = await response.json();

    return respData?.categories as Pick<ArticleSubCategoryType, 'name'>;
  } catch (err) {
    console.log(err);
  }
};

export const fecthCategoryAndSubCategoryData = async ({
  id,
  lang = DEFAULT_LANGUAGE,
}: {
  id: string;
  lang?: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/blocks/categoryBreadcrumb/${id}?lang=${lang}`,
      {
        method: 'GET',
        cache: 'no-cache',
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      } else {
        throw new Error(`Failed to fetch page data: ${response.statusText}`);
      }
    }
    const responseData = await response.json();

    return responseData;
  } catch (err) {
    console.log(err);
  }
};

export const fetchCategoryAndSubCategoryData = async ({
  id,
  lang = DEFAULT_LANGUAGE,
}: {
  id: string;
  lang?: string;
}) => {
  try {
    const response = await fetch(
      `${Config.PUBLIC_API_URL}/api/v1/blocks/categoryBreadcrumb/${id}?lang=${lang}`,
      {
        method: 'GET',
        cache: 'no-cache',
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      } else {
        throw new Error(`Failed to fetch page data: ${response.statusText}`);
      }
    }
    const responseData = await response.json();

    return responseData;
  } catch (err) {
    console.log(err);
  }
};
