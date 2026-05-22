import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { HorizontalNewsOverImageBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';

export const useHorizontalNewsOverImageBlock = ({
  block,
  pageSlug,
}: {
  block: HorizontalNewsOverImageBlockType;
  pageSlug: string;
}) => {
  const [data, setData] = useState<any[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    try {
      const articles = await fetchConditionalNewsAPI({
        block,
        pageSlug: pageSlug ?? 'default',
        lang: selectedLanguage,
      });
      setData(articles);
    } catch (error) {
      console.error('horizontal News Over Image Block Error', error);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return {
    data,
    bannerItem: data?.[0],
    navigation,
  };
};
