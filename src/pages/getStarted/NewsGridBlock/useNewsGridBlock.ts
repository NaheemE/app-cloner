import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NewsGridBlockType } from '@src/types/page';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { ArticleListType } from '@src/types/type';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useNewsGridBlock = ({
  block,
  pageSlug,
}: {
  block: NewsGridBlockType;
  pageSlug: string;
}) => {
  const [data, setData] = useState<ArticleListType[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    setLoading(true);
    const articles = await fetchConditionalNewsAPI({
      block,
      pageSlug: pageSlug ?? 'default',
      lang: selectedLanguage,
    });
    setData(articles);
    setLoading(false);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onTitlePress = () =>
    navigation.navigate(block.subCategory ? Routes.SubCategory : Routes.Category, {
      title: block?.title,
      slug: block.subCategory ? data[0]?.subCategoryId?.slug : data[0]?.categoryId?.slug,
    });

  return {
    data,
    navigation,
    loading,
    onTitlePress,
  };
};
