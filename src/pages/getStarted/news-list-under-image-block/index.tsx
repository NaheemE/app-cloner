import { Pressable, View, Text, ScrollView } from 'react-native';
import ImageComponent from '@src/components/Image';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/TitleTag';
import { Routes } from '@src/route';
import { useStyles } from './useStyles';
import { useNewsListUnderImageBlock } from './useNewsListUnderImageBlock';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { vs } from '@src/utils';

export default function NewsListUnderImageBlock({
  block,
  pageSlug,
}: {
  block: any;
  pageSlug: string;
}) {
  const { data, navigation, onTitlePress } = useNewsListUnderImageBlock({ block, pageSlug });
  const styles = useStyles();
  const { t } = useTranslation();

  if (!data?.length) {
    return null;
  }

  const featuredArticle = data[0];

  return (
    <ScrollView>
      <View style={{ paddingHorizontal: vs(10) }}>
        <NewsTitle title={block?.title} onPress={() => onTitlePress(featuredArticle)} />
      </View>
      <Pressable
        style={styles.featuredContainer}
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: featuredArticle.slug })}
      >
        <ImageComponent
          source={{
            uri: imageUriSelector(featuredArticle?.image),
          }}
          style={styles.featuredImage}
        />
        <View style={styles.overlay}>
          <View style={{ marginTop: vs(70) }} />
          <Text style={styles.featuredTitle} numberOfLines={2}>
            {featuredArticle?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {featuredArticle?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {featuredArticle.title}
          </Text>
        </View>
      </Pressable>

      <View style={styles.articlesGrid}>
        {data.slice(1).map((article) => (
          <Pressable
            key={article?.id}
            style={styles.articleContainer}
            onPress={() => navigation.push(Routes.DetailsPage, { slug: article.slug })}
          >
            <ImageComponent
              source={{ uri: imageUriSelector(article?.image) }}
              style={styles.articleImage}
            />
            <Text style={styles.articleTitle} numberOfLines={4}>
              {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
              {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
              {article?.title}
            </Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
