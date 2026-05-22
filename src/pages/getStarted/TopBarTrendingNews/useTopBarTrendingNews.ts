import { useEffect, useState, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSharedValue } from 'react-native-reanimated';
import { ICarouselInstance } from 'react-native-reanimated-carousel';
import { fetchTrendingNewsAPI } from '@src/services/newsService';
import { Routes } from '@src/route';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';

export const useTopBarTrendingNews = () => {
  const [data, setData] = useState([]);
  const ref = useRef<ICarouselInstance>(null);
  const progress = useSharedValue<number>(0);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchTrendingNewsAPI({ language: selectedLanguage });
    setData(articles);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onPressPagination = (index: number) => {
    ref.current?.scrollTo({
      count: index - progress.value,
      animated: true,
    });
  };

  const handleNavigateToDetails = (slug: string) => {
    navigation.push(Routes.DetailsPage, { slug });
  };

  const handleNavigateToCategory = (slug: string, title: string) => {
    navigation.navigate(Routes.Category, { slug, title });
  };

  const handleNavigateToSubCategory = (slug: string, title: string) => {
    navigation.navigate(Routes.SubCategory, { slug, title });
  };

  return {
    data,
    ref,
    progress,
    navigation,
    onPressPagination,
    handleNavigateToDetails,
    handleNavigateToCategory,
    handleNavigateToSubCategory,
  };
};
