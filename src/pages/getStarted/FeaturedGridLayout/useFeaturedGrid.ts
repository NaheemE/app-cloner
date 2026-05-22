import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { FeaturedGridLayoutType } from '@src/types';
import { useEffect, useState } from 'react';

export const useFeaturedGrid = (block: FeaturedGridLayoutType, pageSlug: string) => {
  const [data, setData] = useState<any[]>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchArticles = async () => {
    try {
      const response = await fetchConditionalNewsAPI({
        block,
        pageSlug,
        lang: selectedLanguage,
      });
      setData(response);
    } catch (error) {
      console.log('feature grid layout block Error', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return { data, selectedLanguage };
};
