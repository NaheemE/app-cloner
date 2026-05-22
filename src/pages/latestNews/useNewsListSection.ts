import { useState, useEffect } from 'react';
import { useNavigation, useTheme } from '@react-navigation/native';
import { fetchLatestNews } from '@src/services/newsService';
import { LATESTNEWS_RESULT_NEWS_LIMIT } from '@src/data/constants';
import { fetchQuotesList } from '@src/services/quotesService';
import { fetchInterviewsList } from '@src/services/interviewsService';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { ArticleType } from '@src/types/article';
import { CustomTheme } from '@src/utils/theme';
import { useTranslation } from 'react-i18next';

type NewListSection = {
  docs: ArticleType[];
  totalDocs: number;
  limit: number;
  page: number;
};

export const useNewsListSection = (props: any) => {
  const [data, setData] = useState<NewListSection>({} as NewListSection);
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    limit: LATESTNEWS_RESULT_NEWS_LIMIT,
    page: 1,
  });
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  const title = props?.route?.params?.title;
  const isArticles = title === 'Articles' || title === 'Articles & Periodicals';
  const isInterviews = title === 'Interviews';
  const isLatestNews = title === t('LATEST_NEWS');

  const handleLoadMore = () => {
    setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
  };

  const showLoadMore = data?.docs?.length > 0 && data && data?.totalDocs > data?.docs?.length;

  const fetch = async () => {
    setLoading(true);
    const response = isLatestNews
      ? await fetchLatestNews({
          limit: filters?.limit,
          page: filters?.page,
          lang: selectedLanguage,
        })
      : isArticles
      ? await fetchQuotesList({
          limit: filters?.limit,
          page: filters?.page,
          lang: selectedLanguage,
        })
      : isInterviews
      ? await fetchInterviewsList({
          limit: filters?.limit,
          page: filters?.page,
          lang: selectedLanguage,
        })
      : null;

    setData((prevData) => {
      if (!prevData?.docs) {
        return response?.data;
      } // Initial load
      return {
        ...response?.data,
        docs: [...prevData.docs, ...response?.data?.docs], // Append new docs
      };
    });

    setLoading(false);
  };

  useEffect(() => {
    fetch();
  }, [filters.page]);

  return {
    data,
    loading,
    filters,
    colors,
    title,
    isArticles,
    isInterviews,
    isLatestNews,
    handleLoadMore,
    showLoadMore,
    navigation,
    t,
  };
};
