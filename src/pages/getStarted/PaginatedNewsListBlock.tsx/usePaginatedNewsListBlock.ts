import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchPaginatedNews } from '@src/services/newsService';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';
import { navigate } from '@src/navigation';

export const usePaginatedNewsListBlock = ({ block }: { block: any }) => {
  const [data, setData] = useState([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const navigation = useNavigation();

  const fetchData = async () => {
    const sort =
      block?.orderBy === 'trending'
        ? '-trendingPosition'
        : block?.orderBy === 'views'
        ? '-views'
        : block?.orderBy === 'oldest'
        ? 'publishedAt'
        : '-publishedAt';
    try {
      const data = await fetchPaginatedNews({
        categoryId: block?.category,
        subCategoryId: block?.subCategory,
        limit: block?.limit,
        sort,
        ...(block?.orderBy === 'trending' && { isTrending: true }),

        lang: selectedLanguage,
      });
      setData(data?.data?.docs);
    } catch (error) {
      console.log('PaginatedNewsListBlock API Error', error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const onTitlePress = () => {
    block?.subCategory
      ? navigate(Routes.SubCategory, {
          slug: data[0]?.subCategoryId?.slug,
          title: data[0]?.subCategoryId?.name?.[selectedLanguage],
        })
      : navigate(Routes.Category, {
          slug: data[0]?.categoryId?.slug,
          title: !data[0].categoryId?.slug?.startsWith('categories-')
            ? data[0]?.categoryId?.slug
            : '',
        });
  };

  return {
    data,
    navigation, // exported for child items
    onTitlePress,
  };
};
