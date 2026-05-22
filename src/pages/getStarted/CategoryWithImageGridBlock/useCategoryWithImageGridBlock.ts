import { useEffect, useState } from 'react';
import { fetchMedia } from '@src/services/commonService';
import { fetchSubCategorieByID } from '@src/services/categoriesService';
import { CategoryWithImageGridBlockCard } from '@src/types/page';

export const useCategoryCard = ({ category }: { category: CategoryWithImageGridBlockCard }) => {
  const [heroImage, setHeroImage] = useState<any>(null);
  const [subCategory, setSubCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [heroImg, subCat] = await Promise.all([
        fetchMedia({ id: category?.image }),
        fetchSubCategorieByID({ id: category?.subCategory }),
      ]);
      setHeroImage(heroImg);
      setSubCategory(subCat);
      setLoading(false);
    };

    fetchData();
  }, [category]);

  return {
    heroImage,
    subCategory,
    loading,
  };
};
