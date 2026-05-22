import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchNewsByIds } from '@src/services/newsService';

export const useRelatedNews = (ids: any) => {
  const [news, setNews] = useState([]);
  const navigation = useNavigation<any>(); // adjusting type as needed

  const fetchRelatedNews = async () => {
    try {
      const response = await fetchNewsByIds({ newsIds: ids });
      setNews(response);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRelatedNews();
  }, []);

  const onNewsPress = (item: any) => {
    navigation.push('DetailsPage', { slug: item.slug });
  };

  return {
    news,
    onNewsPress,
  };
};
