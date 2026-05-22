import { View, Text, Pressable } from 'react-native';
import { useNewsGridBlock } from './useNewsGridBlock';
import { useStyles } from './useStyles';
import ImageComponent from '@src/components/Image';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/TitleTag';
import { Routes } from '@src/route';
import FullSizeSkeleton from '@src/components/loaders/fullSizeSkeleton';
import { NewsGridBlockType } from '@src/types/page';
import { ArticleListItem } from './ArticleListItem';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

export default function NewsGridBlock({
  block,
  pageSlug,
}: {
  block: NewsGridBlockType;
  pageSlug: string;
}) {
  const { data, navigation, loading, onTitlePress } = useNewsGridBlock({ block, pageSlug });
  const styles = useStyles();
  const { t } = useTranslation();

  if (loading) {
    return <FullSizeSkeleton />;
  }

  if (!data?.length || data[0] === null) {
    return <View style={styles.container} />;
  }

  const featuredArticle = data[0];

  return (
    <View style={styles.container}>
      <NewsTitle title={block?.title} onPress={onTitlePress} titleAlign={block?.titleAlignment} />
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
          source={{ uri: imageUriSelector(featuredArticle?.image) }}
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
