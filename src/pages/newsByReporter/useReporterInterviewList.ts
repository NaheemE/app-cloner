import { useState, useEffect } from 'react';
import { useNavigation, useTheme } from '@react-navigation/native';
import { fetchInterviewsByReporter } from '@src/services/commonService';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { InterviewType } from '@src/types/interviews';
import { CustomTheme } from '@src/utils/theme';

type NewListSection = {
  docs: InterviewType[];
  totalDocs: number;
  limit: number;
  page: number;
};

export const useReporterInterviewList = (slug: string) => {
  const [newsData, setNewsData] = useState<NewListSection>({} as NewListSection);
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [filters, setFilters] = useState({
    limit: 10,
    page: 1,
  });
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetchNews = async () => {
    setLoadMoreLoading(true);
    const response = await fetchInterviewsByReporter({
      limit: filters.limit,
      page: filters.page,
      slug: slug,
      lang: selectedLanguage,
    });
    if (response) {
      setNewsData((prev) => ({
        ...response?.data,
        docs: [...(prev?.docs || []), ...(response?.data?.docs || [])],
      }));
      setLoading(false);
      setLoadMoreLoading(false);
    } else {
      console.error('ErroR:', response.error);
      setLoading(false);
    }
  };

  const handleLoadMore = () => {
    setFilters((prev) => ({ ...prev, page: prev?.page + 1 }));
  };

  const showLoadMore = newsData?.docs?.length < newsData?.totalDocs;

  useEffect(() => {
    fetchNews();
  }, [filters?.page]);

  return {
    newsData,
    loading,
    loadMoreLoading,
    navigation,
    colors,
    handleLoadMore,
    showLoadMore,
  };
};
