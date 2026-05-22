import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { FeaturedNewsWithThumbnailsType } from '@src/types/page';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useFeaturedNewsWithThumbnails = ({
  block,
  pageSlug,
}: {
  block: FeaturedNewsWithThumbnailsType;
  pageSlug: string;
}) => {
  const [data, setData] = useState<any[]>([]);
  const [first, setFirst] = useState<any>({});
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchConditionalNewsAPI({
      block,
      pageSlug: pageSlug ?? 'default',
      lang: selectedLanguage,
    });

    if (!articles?.length) {
      return null;
    }

    setFirst(articles[0]);
    setData(articles.slice(1));
  };

  useEffect(() => {
    fetch();
  }, []);

  const onTitlePress = () =>
    navigation.navigate(block?.subCategory ? Routes.SubCategory : Routes.Category, {
      title: block?.title,
      slug: block?.subCategory ? first?.subCategoryId?.slug : first?.categoryId?.slug,
    });

  return {
    data,
    first,
    navigation,
    onTitlePress,
  };
};
