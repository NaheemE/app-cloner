import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { fetchConditionalNewsAPI } from '@src/services/newsService';
import NewsTitle from '@src/components/newsTitle';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { NewsGridBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';
import { ArticleListType } from '@src/types/type';
import { useAppSelector } from '@src/slice/store';
import { useStyles } from './useStyles';
import { CategoryArticleCard } from '@src/components';

export default function ShowCategoryGridBox({
  block,
  pageSlug,
}: {
  block: NewsGridBlockType;
  pageSlug: string;
}) {
  const [data, setData] = useState<ArticleListType[]>([]);

  const navigation = useNavigation<NavigationProp>();
  const styles = useStyles();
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

  if (!data?.length || data[0] === null) {
    return null;
  }

  return (
    <View>
      <View style={styles.cardContainer}>
        <NewsTitle
          title={block?.title}
          textColor="blue"
          onPress={() =>
            navigation.navigate(block.subCategory ? Routes.SubCategory : Routes.Category, {
              title: block?.title,
              slug: block.subCategory ? data[0]?.subCategoryId?.slug : data[0]?.categoryId?.slug,
            })
          }
        />
        {data.map((article, index) => (
          <CategoryArticleCard
            key={article?.id}
            article={article}
            onPress={() => navigation.push(Routes.DetailsPage, { slug: article?.slug })}
            onCategoryPress={() =>
              navigation.navigate(Routes.Category, {
                slug: article?.categoryId?.slug,
                title: article?.categoryId?.name?.[selectedLanguage],
              })
            }
            showSeparator={index < data?.length - 1}
          />
        ))}
      </View>
    </View>
  );
}
