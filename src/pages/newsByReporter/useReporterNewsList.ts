import { useEffect, useState } from 'react';
import { useNavigation, useTheme } from '@react-navigation/native';
import { fetchNewsByReporter } from '@src/services/commonService';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { ArticleBylineType, ArticleType } from '@src/types/article';
import { CustomTheme } from '@src/utils/theme';

type NewListSection = {
  docs: ArticleType[];
  totalDocs: number;
  limit: number;
  page: number;
};

export const useReporterNewsList = (slug: string) => {
  const [newsData, setNewsData] = useState<NewListSection>({} as NewListSection);
  const [loading, setLoading] = useState(true);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const [profile, setProfile] = useState<ArticleBylineType>({} as ArticleBylineType);
  const [filters, setFilters] = useState({
    limit: 10,
    page: 1,
  });
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetchNews = async () => {
    setLoadMoreLoading(true);
    const response = await fetchNewsByReporter({
      limit: filters.limit,
      page: filters.page,
      slug: slug,
      lang: selectedLanguage,
    });
    if (response) {
      setProfile(response?.byline);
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

  const profilePic = profile?.image?.sizes?.ld?.filename
    ? profile?.image?.sizes?.ld?.filename
    : profile?.image?.filename;

  const reporterName = profile?.name;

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
    filters,
    profile,
    profilePic,
    reporterName,
    handleLoadMore,
    showLoadMore,
    navigation,
    colors,
  };
};
