import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { HorizontalNewsCarouselBlockType } from '@src/types';
import { useEffect } from 'react';

export const useVideoGrid = (block: HorizontalNewsCarouselBlockType, pageSlug: string) => {
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchArticles = async () => {
    try {
      const response = await fetchConditionalNewsAPI({
        block,
        pageSlug,
        lang: selectedLanguage,
      });
    } catch (error) {
      console.log('useHorizontalNewsCarousel Error', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return {};
};
