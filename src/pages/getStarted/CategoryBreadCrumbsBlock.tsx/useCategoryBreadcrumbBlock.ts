import { useEffect, useState } from 'react';
import { fecthCategoryAndSubCategoryData } from '@src/services/categoriesService';
import { CategoryBreadcrumbBlockType } from '@src/types/page';
import { useAppSelector } from '@src/slice';

export const useCategoryBreadcrumbBlock = ({ block }: { block: CategoryBreadcrumbBlockType }) => {
  const [data, setData] = useState<any>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchCrumbsData = async () => {
    const categoryData = await fecthCategoryAndSubCategoryData({
      id: block?.category,
      lang: selectedLanguage,
    });
    setData(categoryData.data);
  };

  useEffect(() => {
    fetchCrumbsData();
  }, [block?.category]);

  return {
    data,
  };
};
