import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { ArticleListType } from '@src/types/type';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { FeaturedNewsOverImageBlockType } from '@src/types/page';
import { Routes } from '@src/route';

export const useFeaturedNewsOverImageBlock = ({
  block,
  pageSlug,
}: {
  block: FeaturedNewsOverImageBlockType;
  pageSlug: string;
}) => {
  const navigation = useNavigation<NavigationProp>();
  const [data, setData] = useState<ArticleListType[]>([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchConditionalNewsAPI({
      block,
      pageSlug: pageSlug ?? 'default',
      lang: selectedLanguage,
    });
    setData(articles);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onNavigateToCategory = () =>
    navigation.navigate(Routes.Category, {
      slug: data[0]?.categoryId?.slug,
      title: block?.title,
    });

  // Helper for navigating to details could be added too, but direct call is also fine.

  return {
    data,
    navigation, // exporting navigation for direct use
    onNavigateToCategory,
  };
};
