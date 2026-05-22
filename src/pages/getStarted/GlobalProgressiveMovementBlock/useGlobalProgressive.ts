import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { GlobalProgressiveMovementBlockType } from '@src/types';
import { useEffect, useState } from 'react';

export const useGlobalProgressive = (
  block: GlobalProgressiveMovementBlockType,
  pageSlug: string,
) => {
  const [featuredArticle, setFeaturedArticle] = useState();
  const [gridArticles, setGridArticles] = useState<any[]>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchArticles = async () => {
    try {
      const featuredBlock = {
        ...block.featuredArticle,
        id: block?.id ? `${block.id}_featured` : `featured_${Date.now()}`,
        blockType: 'globalProgressiveMovementBlock',
        limit: 1,
        orderBy: block.featuredArticle.orderBy || 'latest',
        category: block.featuredArticle.isSpecificCategory
          ? block.featuredArticle.specificCategory
          : undefined,
        subCategory: block.featuredArticle.isSpecificCategory
          ? block.featuredArticle.subCategory
          : undefined,
        isSpecificCategory: block.featuredArticle.isSpecificCategory,
      };

      const gridBlock = {
        ...block.gridArticles,
        id: block?.id ? `${block.id}_grid` : `grid_${Date.now()}`,
        blockType: 'globalProgressiveMovementBlock',
        limit: block.gridArticles.limit || 4,
        orderBy: block.gridArticles.orderBy || 'latest',
        category: block.gridArticles.isSpecificCategory
          ? block.gridArticles.specificCategory
          : undefined,
        subCategory: block.gridArticles.isSpecificCategory
          ? block.gridArticles.subCategory
          : undefined,
        isSpecificCategory: block.gridArticles.isSpecificCategory,
      };

      const [featuredData, gridData] = await Promise.all([
        fetchConditionalNewsAPI({
          block: featuredBlock,
          pageSlug,
          lang: selectedLanguage,
        }),
        fetchConditionalNewsAPI({
          block: gridBlock,
          pageSlug,
          lang: selectedLanguage,
        }),
      ]);

      setFeaturedArticle(featuredData[0]);
      setGridArticles(gridData);
    } catch (error) {
      console.log('useHorizontalNewsCarousel Error', error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return { featuredArticle, gridArticles, selectedLanguage };
};
