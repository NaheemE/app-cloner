import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { HeroBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { ArticleListType } from '@src/types/type';
import { fetchGlobalCarousel } from '@src/services';

export const useHeroBlock = ({ block, pageSlug }: { block: HeroBlockType; pageSlug: string }) => {
  const [data, setData] = useState<ArticleListType[]>([]);
  const [highLightData, setHighLightData] = useState<ArticleListType[]>([]);
  const [loading, setLoading] = useState(true);

  const navigation = useNavigation<NavigationProp>();
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const fetch = async () => {
    try {
      block.carousel = block?.carouselSettings?.carousel;
      if (block?.carouselSettings?.dataSource === 'dynamic') {
        const carouselGlobalConfig = await fetchGlobalCarousel({ lang: selectedLanguage });
        block.carousel = carouselGlobalConfig?.carousel;
      } else if (block?.carouselSettings?.dataSource === 'flagged') {
        block.carousel = [];
      }

      const {
        highlightNews: highlights,
        carousalNews: articles,
        bottomCardsNews: bottomArticles,
      } = await fetchConditionalNewsAPI({
        block,
        pageSlug,
        lang: selectedLanguage,
      });

      const highLightsWithBottomArticlse = [...highlights, ...bottomArticles.slice(0, 2)];

      setHighLightData(highLightsWithBottomArticlse);

      setData(articles.slice(0, 5));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [selectedLanguage]);

  return {
    data,
    highLightData,
    loading,
    navigation, // exported for render helper
  };
};
