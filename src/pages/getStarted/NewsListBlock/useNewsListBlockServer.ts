import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { NewsListBlockType } from '@src/types/page';
import { ArticleListType } from '@src/types/type';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useNewsListBlockServer = ({
  block,
  pageSlug,
}: {
  block: NewsListBlockType;
  pageSlug: string;
}) => {
  const [data, setData] = useState<ArticleListType[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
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
      console.error('Inside news list block server', error);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const navigateToCategory = (title: string) => {
    if (title === 'General News') {
      return;
    } else {
      navigation.navigate(
        block?.subCategory && route.name !== 'GetStarted' ? Routes.SubCategory : Routes.Category,
        {
          title: block?.title,
          slug:
            route.name === 'GetStarted' ? data[0]?.categoryId?.slug : data[0]?.subCategoryId?.slug,
        },
      );
    }
  };

  return {
    data,
    navigation, // exported for renderCard usage
    navigateToCategory,
  };
};
