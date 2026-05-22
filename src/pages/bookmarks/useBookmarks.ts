import { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { fetchAllBookmarks } from '@src/services/commonService';
import { postNewsBookmark } from '@src/services/newsService';
import { navigate } from '@src/navigation/main';
import Config from 'react-native-config';
import Share from 'react-native-share';
import { ArticleType } from '@src/types/article';
import { QuoteDetailType } from '@src/types/quotes';
import { InterviewType } from '@src/types/interviews';
import { useTranslation } from 'react-i18next';

type Tab = {
  id: string;
  name: string;
};

export const useBookmarks = () => {
  const [newsData, setNewsData] = useState<ArticleType[]>([]);
  const [quotesData, setQuotesData] = useState<QuoteDetailType[]>([]);
  const [interviewsData, setInterviewsData] = useState<InterviewType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'news' | 'quotes' | 'interviews'>('news');
  const { t } = useTranslation();

  const tabs: Tab[] = [
    { id: 'news', name: t('NEWS') },
    { id: 'quotes', name: t('ARTICLES_PERIODICALS') },
    { id: 'interviews', name: t('INTERVIEWS') },
  ];

  const getSavedNews = async () => {
    try {
      const response = await fetchAllBookmarks();
      setNewsData(response.data?.news?.data || []);
      setQuotesData(response.data?.quotes?.data || []);
      setInterviewsData(response.data?.interviews?.data || []);
    } catch (error) {
      console.error('Error fetching bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getSavedNews();
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      setNewsData([]);
      setQuotesData([]);
      setInterviewsData([]);
      getSavedNews();
    }, []),
  );

  const getCurrentData = () => {
    switch (activeTab) {
      case 'news':
        return newsData;
      case 'quotes':
        return quotesData;
      case 'interviews':
        return interviewsData;
      default:
        return [];
    }
  };

  const getItemSummary = (item: ArticleType | QuoteDetailType | InterviewType): string => {
    if ('summary' in item && item.summary) {
      return item.summary.trim();
    }
    if ('quote' in item && item.quote) {
      return item.quote.trim();
    }
    return '';
  };

  const handleNavigation = (item: ArticleType | QuoteDetailType | InterviewType): void => {
    if (activeTab === 'interviews') {
      navigate('DetailsPage', { slug: item?.slug, interview: true });
    } else if (activeTab === 'quotes') {
      navigate('DetailsPage', { slug: item?.slug, fromArticles: true });
    } else {
      navigate('DetailsPage', { slug: item?.slug });
    }
  };

  const handleBookmark = async (id?: string) => {
    if (!id) {
      return;
    }
    try {
      await postNewsBookmark({
        newsId: id,
        type: activeTab,
        isBookmarked: false,
      });
      getSavedNews();
    } catch (err) {
      console.log(err);
    }
  };

  const getResourceSlug = (categoryId: string, subCategoryId: string) => {
    switch (activeTab) {
      case 'quotes':
        return 'articles-periodicals';
      case 'interviews':
        return 'interviews';
      default:
        return `${categoryId}/${subCategoryId}`;
    }
  };

  const handleShare = (
    title: string,
    slug: string,
    categoryId: string,
    subCategoryId: string,
    language: string,
  ) => {
    const options = {
      message: title,
      url: `${Config.PUBLIC_CLIENT_URL}${language}-IN/${getResourceSlug(
        categoryId,
        subCategoryId,
      )}/${slug}`,
    };

    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  };

  return {
    tabs,
    activeTab,
    setActiveTab,
    loading,
    currentData: getCurrentData(),
    handleBookmark,
    handleShare,
    handleNavigation,
    getItemSummary,
    t,
  };
};
