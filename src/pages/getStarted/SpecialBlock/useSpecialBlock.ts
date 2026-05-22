import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchSpecialCategories } from '@src/services/categoriesService';
import { ArticleCategoryType } from '@src/types/article';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';
import { inAppBrowser } from '@src/utils/inAppBrowser';

export const useSpecialBlock = ({ block }: { block: any }) => {
  const navigation = useNavigation<NavigationProp>();
  const [data, setData] = useState<ArticleCategoryType[]>([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const specials = await fetchSpecialCategories();
      setData(specials || []);
    } catch (error) {
      console.log('🚀 ~ fetch ~ error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const handlePress = (category: any) => {
    if (category.categoryName === 'ഇ-പേപ്പർ') {
      // Keeping literal string from original
      navigation.navigate(category?.url);
    } else {
      navigation.navigate(Routes.Category, category);
    }
  };

  const onCategoryPress = (category: any, categoryDetails: any) => {
    if (categoryDetails?.name === 'Aksharamuttam') {
      inAppBrowser('https://aksharamuttam.prajasakti.com/login');
    } else {
      handlePress({
        slug: category?.link?.replace('/', ''),
        title: categoryDetails?.name,
      });
    }
  };

  return {
    data,
    loading,
    handlePress, // Export handlePress for direct use in map
    onCategoryPress,
  };
};
