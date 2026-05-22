import { useState, useEffect } from 'react';
import { useRoute, useTheme, useNavigation } from '@react-navigation/native';
import { fetchSearchData, fetchSearchResult } from '@src/services/commonService';
import { ArticleType } from '@src/types/article';
import { SEARCH_RESULT_NEWS_LIMIT } from '@src/data/constants';
import { useAppSelector } from '@src/slice/store';
import { CustomTheme } from '@src/utils/theme';

type ArticleSearchType = {
  docs: ArticleType[];
  hasNextPage: string;
  hasPrevPage: string;
  limit: number;
  nextPage: number;
  page: number;
  pagingCounter: number;
  prevPage: number;
  totalDocs: number;
  totalPages: number;
};

export const useSearch = () => {
  const route: any = useRoute();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [data, setData] = useState<ArticleSearchType | any>();
  const [keywords, setKeyWords] = useState([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [debounceTimeout, setDebounceTimeout] = useState<NodeJS.Timeout | null>();
  const [filters, setFilters] = useState({
    limit: SEARCH_RESULT_NEWS_LIMIT,
    page: 1,
  });
  const [listLoading, setListLoading] = useState(false);
  const { colors } = useTheme() as CustomTheme;
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const showLoadMore = data?.docs?.length > 0 && data && data?.totalDocs > data?.docs?.length;

  const handleLoadMore = () => {
    setListLoading(true);
    setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
  };

  const fetch = async () => {
    setLoading(true);
    const articles = await fetchSearchData();
    setKeyWords(articles?.keywords);
    setData(articles?.news);
    setLoading(false);
  };

  useEffect(() => {
    if (route.params?.searchText) {
      return;
    }
    fetch();
  }, []);

  useEffect(() => {
    if (route.params?.searchText) {
      setSearchQuery(route.params?.searchText);
      handleSearch(route.params?.searchText);
    }
  }, [route.params?.searchText]);

  const debouncedSearch = (query: string) => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }

    const timeout = setTimeout(() => {
      if (query.trim().length >= 2) {
        handleSearch(query);
      } else {
        setData([]);
      }
    }, 500);

    setDebounceTimeout(timeout);
  };

  const handleSearch = async (query: string) => {
    setData([]);
    setLoading(true);
    await fetchResultAPI(query);
    setLoading(false);
  };

  const handleQueryChange = (query: string) => {
    setSearchQuery(query);
    debouncedSearch(query);
  };

  const fetchResultAPI = async (query: string) => {
    try {
      const result = await fetchSearchResult({
        searchQuery: query,
        limit: filters.limit,
        page: filters.page,
        lang: selectedLanguage,
      });
      setData((prevData: ArticleSearchType) => ({
        ...result?.data,
        docs: [...(prevData?.docs || []), ...(result?.data?.docs || [])],
      }));
      setListLoading(false);
    } catch (error) {
      console.log('fetch search result api err', error);
    }
  };

  useEffect(() => {
    if (filters.page > 1) {
      fetchResultAPI(searchQuery);
    }
  }, [filters.page]);

  return {
    searchQuery,
    setSearchQuery,
    data,
    setData,
    keywords,
    setKeyWords,
    loading,
    setLoading,
    debounceTimeout,
    setDebounceTimeout,
    filters,
    setFilters,
    listLoading,
    setListLoading,
    colors,
    isDarkMode,
    showLoadMore,
    handleLoadMore,
    handleQueryChange,
    navigation,
  };
};
