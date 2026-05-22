import { useEffect, useState } from 'react';
import { useTheme, useNavigation } from '@react-navigation/native';
import { fetchNewsByTag } from '@src/services/newsService';
import { NewsByCategoryType, NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { CustomTheme } from '@src/utils/theme';

export const useTagPage = (props: any) => {
  const [data, setData] = useState<NewsByCategoryType>({} as NewsByCategoryType);
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [filters, setFilters] = useState({
    limit: 10,
    page: 1,
  });
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const navigation = useNavigation<NavigationProp>();

  const fetch = async () => {
    const articles = await fetchNewsByTag({
      tagSlug: props?.route?.params?.slug,
      limit: filters.limit,
      page: filters.page,
      lang: selectedLanguage,
    });

    setData((prevData) => ({
      ...articles?.data,
      docs: [...(prevData?.docs || []), ...(articles?.data?.docs || [])],
    }));
    setLoading(false);
    setLoadMoreLoading(false);
  };

  const showLoadMore = data?.docs?.length > 0 && data && data?.totalDocs > data?.docs?.length;

  const handleLoadMore = () => {
    setLoadMoreLoading(true);
    setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
  };

  useEffect(() => {
    fetch();
  }, [filters.page, props?.route?.params?.slug]);

  return {
    data,
    loading,
    loadMoreLoading,
    colors,
    isDarkMode,
    handleLoadMore,
    showLoadMore,
    navigation,
  };
};
