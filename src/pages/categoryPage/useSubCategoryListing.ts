import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchNewsBySubCategory } from '@src/services/newsService';
import { fetchQuotesList } from '@src/services/quotesService';
import { QUOTE_PAGE_RESULT_LIMIT } from '@src/data/constants';
import { fetchInterviewsList } from '@src/services/interviewsService';
import { fetchPodcast } from '@src/services/podcastService';
import { NavigationProp, NewsByCategoryType, PodcastListType } from '@src/types/common';
import { InterviewListType } from '@src/types/interviews';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export type DataContentType = NewsByCategoryType | PodcastListType | InterviewListType;

export const useSubCategoryListing = (props: any) => {
  const [data, setData] = useState<DataContentType>({} as DataContentType);
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState<boolean>(true);
  const [filters, setFilters] = useState({
    limit: QUOTE_PAGE_RESULT_LIMIT,
    page: 1,
  });
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const showLoadMore = data?.docs?.length > 0 && data && data?.totalDocs > data?.docs?.length;

  const fetch = async () => {
    const articles = await fetchNewsBySubCategory({
      subCategorySlug: props?.route?.params?.slug,
      limit: filters?.limit,
      page: filters?.page,
      language: selectedLanguage,
    });

    setData((prevData) => ({
      ...articles?.data,
      docs: [...(prevData?.docs || []), ...(articles?.data?.docs || [])],
    }));
    setLoading(false);
  };
  const getPodcasts = async () => {
    try {
      const response = await fetchPodcast({ limit: 20, page: 1, lang: selectedLanguage });

      setData(response);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchList = async () => {
    const response =
      props.route.params.title === 'Articles'
        ? await fetchQuotesList({
            limit: filters?.limit,
            page: filters?.page,
            lang: selectedLanguage,
          })
        : await fetchInterviewsList({
            limit: filters?.limit,
            page: filters?.page,
            lang: selectedLanguage,
          });

    setData((prevData) => ({
      ...response,
      docs: [...(prevData?.docs || []), ...(response?.data?.docs || [])],
    }));
    setLoading(false);
  };

  const handleLoadMore = () => {
    setLoading(true);
    setFilters((prev) => ({ ...prev, page: prev.page + 1 }));
  };

  const onItemPress = (item: any) => {
    navigation.push(Routes.DetailsPage, {
      slug: item?.slug,
      interview: item?.interviewee ? true : false,
      isPodcast: props?.route?.params?.podcast ? true : false,
      podCastData: item,
      ...(props.route.params.title === 'Articles' && { fromArticles: true }),
    });
  };

  useEffect(() => {
    if (props?.route?.params?.title === 'Articles' || props?.route?.params?.title === 'Interview') {
      fetchList();
    } else if (props?.podcast || props?.route?.params?.podcast) {
      getPodcasts();
    } else {
      fetch();
    }
  }, [filters.page]);

  return {
    data,
    loading,
    filters,
    showLoadMore,
    handleLoadMore,
    onItemPress,
    navigation, // exported incase
  };
};
