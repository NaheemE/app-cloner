import { View, Text, Pressable } from 'react-native';
import ImageComponent from '@src/components/Image';
import NewsTitle from '@src/components/newsTitle';
import { Routes } from '@src/route';
import { FeaturedNewsOverImageBlockType } from '@src/types/page';
import TitleTag from '@src/components/TitleTag';
import { useStyles } from './useStyles';
import { useFeaturedNewsOverImageBlock } from './useFeaturedNewsOverImageBlock';
import { ArticleListItem } from './ArticleListItem';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

export default function FeaturedNewsOverImageBlock({
  block,
  pageSlug,
}: {
  block: FeaturedNewsOverImageBlockType;
  pageSlug: string;
}) {
  const { data, navigation, onNavigateToCategory } = useFeaturedNewsOverImageBlock({
    block,
    pageSlug,
  });
  const styles = useStyles();
  const { t } = useTranslation();

  if (!data?.length) {
    return null;
  }

  const featuredArticle = data[0];

  return (
    <View style={styles.container}>
      <NewsTitle title={block?.title} onPress={onNavigateToCategory} />

      <Pressable
        style={styles.featuredContainer}
        onPress={() => navigation.push(Routes.DetailsPage, { slug: featuredArticle.slug })}
      >
        <Text style={styles.featuredTitle} numberOfLines={3}>
          {featuredArticle?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
          {featuredArticle?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
          {featuredArticle.title}
        </Text>
        <ImageComponent
          source={{
            uri: imageUriSelector(featuredArticle?.image),
          }}
          style={styles.featuredImage}
        />
      </Pressable>

      <View>
        {data.slice(1).map((article) => (
          <ArticleListItem key={article.id} article={article} navigation={navigation} />
        ))}
      </View>
    </View>
  );
}
