import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchNewsById } from '@src/services/newsService';
import { fetchMedia } from '@src/services/commonService';
import { TransparentImageWithNewsBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';
import { useAppSelector } from '@src/slice';

export const useTransparentImageWithNewsBlock = ({
  block,
}: {
  block: TransparentImageWithNewsBlockType;
}) => {
  const [heroImage, setHeroImage] = useState<any>(null);
  const [backgroundImage, setBackgroundImage] = useState<any>(null);
  const [article, setArticle] = useState<any>(null);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    const fetchData = async () => {
      const heroImg = await fetchMedia({ id: block?.heroImage });
      setHeroImage(heroImg);

      if (block?.backgroundImage) {
        const bgImg = await fetchMedia({ id: block?.backgroundImage });
        setBackgroundImage(bgImg);
      }

      const articleData = await fetchNewsById(block?.title);
      setArticle(articleData);
    };

    fetchData();
  }, [block]);

  const onCategoryPress = () =>
    navigation.navigate(Routes.Category, {
      slug: article?.categoryId?.slug,
      title: article?.categoryId?.name,
    });

  const onSubCategoryPress = () =>
    navigation.navigate(Routes.SubCategory, {
      slug: article?.subCategoryId?.slug,
      title: article?.subCategoryId?.name?.[selectedLanguage],
    });

  const onReadMorePress = () => navigation.navigate(Routes.DetailsPage, { slug: article?.slug });

  return {
    heroImage,
    backgroundImage,
    article,
    navigation,
    onCategoryPress,
    onSubCategoryPress,
    onReadMorePress,
  };
};
