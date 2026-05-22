import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { CarouselBlockType } from '@src/types';
import { useEffect, useState } from 'react';

export const useCarousel = (block: CarouselBlockType, pageSlug: string) => {
  const [data, setData] = useState<any[]>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const serializableBlock = block
    ? {
        id: block.id,
        blockType: block.blockType,
        category: block.category,
        subCategory: block.subCategory,
        title: block.title,
        orderBy: block.orderBy,
        limit: block.limit,
        slidesToShow: block.slidesToShow,
        slidesToScroll: block.slidesToScroll,
        showViewMore: block.showViewMore,
      }
    : null;

  const fetchArticles = async () => {
    try {
      const response = await fetchConditionalNewsAPI({
        block: serializableBlock,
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

  return { data, selectedLanguage };
};
