import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { NewsListUnderImageBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { ArticleListType } from '@src/types/type';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useNewsListUnderImageBlock = ({
  block,
  pageSlug,
}: {
  block: NewsListUnderImageBlockType;
  pageSlug: string;
}) => {
  const navigation = useNavigation<NavigationProp>();
  const [data, setData] = useState<ArticleListType[]>([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchConditionalNewsAPI({
      block,
      pageSlug: pageSlug ?? 'default',
      limit: 7,
      lang: selectedLanguage,
    });
    setData(articles);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onTitlePress = (featuredArticle: ArticleListType) => {
    navigation.navigate(block?.subCategory ? Routes.SubCategory : Routes.Category, {
      title: block?.title,
      slug: featuredArticle?.subCategoryId?.slug ?? featuredArticle?.categoryId?.slug,
    });
  };

  return {
    data,
    navigation,
    onTitlePress,
  };
};
