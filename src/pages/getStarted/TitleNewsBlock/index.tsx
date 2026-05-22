import { View, Text, ScrollView, Pressable } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { Routes } from '@src/route';
import TitleTag from '@src/components/TitleTag';
import { TitleNewsBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useTitleNewsBlock } from './useTitleNewsBlock';
import { useTranslation } from 'react-i18next';

type Article = {
  title: string;
  publishedAt: string;
  slug: string;
  readTime: number;
  isLiveNews: boolean;
  isInPrint: boolean;
};
export default function TitleNewsBlock({
  block,
  pageSlug,
}: {
  block: TitleNewsBlockType;
  pageSlug: string;
}) {
  const { data, loading, navigation, onTitlePress } = useTitleNewsBlock({
    block,
    pageSlug,
  });
  const { t } = useTranslation();
  const styles = useStyles();

  if (!loading && (!data || data?.length === 0)) {
    return null;
  }

  return (
    <View style={styles.mainContainer}>
      <NewsTitle title={block?.title} onPress={onTitlePress} />
      <ScrollView horizontal={true} style={styles.container} showsHorizontalScrollIndicator={false}>
        {data?.map((article: Article, index) => {
          return (
            <Pressable
              onPress={() =>
                navigation.push(Routes.DetailsPage, {
                  slug: article?.slug,
                })
              }
              key={index}
              style={styles.newsBlock}
            >
              <View style={styles.header}>
                <Text style={styles.timeAgo}>
                  {article?.readTime}
                  {t('MIN_READ')}
                </Text>
                <View style={styles.redLine} />
              </View>
              <Text style={styles.newsTitle} numberOfLines={4}>
                {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                {article?.title}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
