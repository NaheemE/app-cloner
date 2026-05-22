import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SidebarNewsGridBlockType } from '@src/types/page';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import { ArticleListType } from '@src/types/type';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

export const useSideBarNewsGridBlock = ({
  block,
  pageSlug,
}: {
  block: SidebarNewsGridBlockType;
  pageSlug: string;
}) => {
  const [data, setData] = useState<ArticleListType[]>([]);
  const [carouselData, setCarouselData] = useState<ArticleListType[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    try {
      const articles = await fetchConditionalNewsAPI({
        block,
        pageSlug: pageSlug ?? 'default',
        limit: block?.limit ?? 5,
        lang: selectedLanguage,
      });

      setData(articles);

      if (block?.showCarousal && block?.carousalCategory) {
        const { id, _id, ...blockRest } = block;
        const res = await fetchConditionalNewsAPI({
          block: {
            ...blockRest,
            blockType: 'sidebarNewsGridBlock',
            category: block.carousalCategory,
            subCategory: block.carousalSubCategory,
            limit: 5,
          },
          pageSlug,
          lang: selectedLanguage,
        });
        setCarouselData(res);
      }
    } catch (error) {
      console.log('Side bar news grid block error', error);
    }
  };

  useEffect(() => {
    fetch();
  }, [block]);

  const onTitlePress = () =>
    navigation.navigate(block.subCategory ? Routes.SubCategory : Routes.Category, {
      title: block?.title,
      slug: block.subCategory ? data[0]?.subCategoryId?.slug : data[0]?.categoryId?.slug,
    });

  return {
    data,
    navigation,
    onTitlePress,
    carouselData,
  };
};
