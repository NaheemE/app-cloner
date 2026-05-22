import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { FeaturedWithFourCardsBlockType } from '@src/types';
import { useEffect, useState } from 'react';

export const useFeaturedWithFourCards = (
  block: FeaturedWithFourCardsBlockType,
  pageSlug: string,
) => {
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
      console.log('useHorizontalNewsCarousel Error', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return { data };
};
