import { fetchCategoryAndSubCategoryData, fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { MultiColumnNewsBlockType } from '@src/types';
import { useEffect, useState } from 'react';

export const useMultiColumnNews = (block: MultiColumnNewsBlockType, pageSlug: string) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [data, setData] = useState<any[]>([]);
  const [categoriesData, setCategoriesData] = useState<any[]>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchCategorySubcategories = async () => {
    try {
      const categoryId = typeof block.category === 'string' ? block.category : block.category.id;
      const categoriesResponse = await fetchCategoryAndSubCategoryData({
        id: categoryId,
        lang: selectedLanguage,
      });
      const firstSubCategory = categoriesResponse?.data?.subCategories?.[0];
      setCategoriesData(categoriesResponse?.data?.subCategories);
      setSelectedSubCategory(firstSubCategory || firstSubCategory);
    } catch (error) {
      console.log('multi column categroy Error', error);
    }
  };

  const fetchArticles = async () => {
    try {
      const newsBlock = {
        id: block?.id ? `${block.id}_news` : `news_${Date.now()}`,
        blockType: 'multiColumnNewsBlock',
        limit: 5,
        orderBy: block?.orderBy || 'latest',
        category: typeof block.category === 'string' ? block.category : block.category?.id,
        subCategory: selectedSubCategory?._id || selectedSubCategory?.id,
        isSpecificCategory: true,
      };
      const newsResponse = await fetchConditionalNewsAPI({
        block: newsBlock,
        pageSlug,
        lang: selectedLanguage,
        limit: 5,
      });
      setData(newsResponse);
    } catch (error) {
      console.log('useHorizontalNewsCarousel Error', error);
    }
  };

  const handleSubCategoryClick = (subCategory: string) => {
    setSelectedSubCategory(subCategory);
  };

  useEffect(() => {
    fetchArticles();
  }, [selectedSubCategory?._id, selectedSubCategory?.id]);

  useEffect(() => {
    fetchCategorySubcategories();
  }, []);

  return { data, categoriesData, handleSubCategoryClick, selectedSubCategory };
};
