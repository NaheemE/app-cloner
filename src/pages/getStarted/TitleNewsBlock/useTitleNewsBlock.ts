import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { TitleNewsBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useTitleNewsBlock = ({
  block,
  pageSlug,
}: {
  block: TitleNewsBlockType;
  pageSlug: string;
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<NavigationProp>();
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const fetch = async () => {
    try {
      setLoading(true);
      const articles = await fetchConditionalNewsAPI({
        block,
        pageSlug: pageSlug ?? 'default',
        limit: block?.limit || 4,
        lang: selectedLanguage,
      });
      setData(articles);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching news titles:', error);
      setLoading(false); // Ensure loading is off even on error
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const onTitlePress = () => navigation.navigate(Routes.NewsListSection, { title: 'Latest News' });

  return {
    data,
    loading,
    navigation, // exported for render
    onTitlePress,
  };
};
