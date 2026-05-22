import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { QuoteDetailType, QuotesCarouselBlockType } from '@src/types';
import { useEffect, useState } from 'react';

export const useQuotesCarousel = (block: QuotesCarouselBlockType, pageSlug: string) => {
  const [quotes, setQuotes] = useState<QuoteDetailType[]>([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const serializableBlock = block
    ? {
        id: block.id,
        blockType: block.blockType,
        title: block.title,
        category: block.category,
        subCategory: block.subCategory,
        orderBy: block.orderBy,
        limit: block.limit,
        slidesToShow: block.slidesToShow,
        slidesToScroll: block.slidesToScroll,
        showViewMore: block.showViewMore,
      }
    : null;

  const blockToSend: any = block || serializableBlock || {};

  const fetchQuotes = async () => {
    const response = await fetchConditionalNewsAPI({
      block: blockToSend,
      pageSlug,
      lang: selectedLanguage,
    });
    setQuotes(response);
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  return { quotes, selectedLanguage };
};
