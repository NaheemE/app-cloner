import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { FeaturedVideoNewsBlockType } from '@src/types/page';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useFeaturedVideoNewsBlock = ({
  block,
  pageSlug,
}: {
  block: FeaturedVideoNewsBlockType;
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
      limit: 4,
      lang: selectedLanguage,
    });
    setData(articles.slice(1));
    setFirst(articles[0]);

    if (!articles?.length) {
      return null;
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const onTitlePress = () =>
    navigation.navigate(Routes.Category, {
      title: block?.title,
      slug: first?.categoryId?.slug,
    });

  const onVideoCategoryPress = () =>
    navigation.navigate(Routes.Category, {
      slug: first?.categoryId?.slug,
      title: first?.categoryId?.name?.[selectedLanguage],
    });

  const onVideoSubCategoryPress = () =>
    navigation.navigate(Routes.SubCategory, {
      slug: first?.subCategoryId?.slug,
      title: first?.subCategoryId.name?.[selectedLanguage],
    });

  return {
    data,
    first,
    navigation,
    onTitlePress,
    onVideoCategoryPress,
    onVideoSubCategoryPress,
  };
};
