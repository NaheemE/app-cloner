import { View, Text, Pressable } from 'react-native';
import { useTranslation } from 'react-i18next';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import { FourColumnGridBlockType, FourColumnGridColumnType } from '@src/types/page';
import { Routes } from '@src/route';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { CardBottomContainer, ImageComponent } from '@src/components';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/titleTag';

import { useStyles } from './useStyles';
import { useFourColumnGridBlock } from './useFourColumnGridBlock';

export default function FourColumnGridBlock({
  block,
  pageSlug,
}: {
  block: FourColumnGridBlockType;
  pageSlug: string;
}) {
  const { t } = useTranslation();
  const styles = useStyles();
  const { navigation, selectedLanguage, loading, columnEntries } = useFourColumnGridBlock({
    block,
    pageSlug,
  });

  if (loading) {
    return null;
  }

  if (!columnEntries?.length) {
    return null;
  }

  const resolveColumnHeaderTitle = (
    column: FourColumnGridColumnType,
    featuredArticle: any,
  ): string => {
    const titleVal = column?.title;
    if (!titleVal) {
      const catName = featuredArticle?.categoryId?.name?.[selectedLanguage];
      const catSlug = featuredArticle?.categoryId?.slug;
      return catName || catSlug || '';
    }
    if (typeof titleVal === 'string') {
      return titleVal.trim();
    }
    return titleVal[selectedLanguage]?.trim() || '';
  };

  return (
    <View style={styles.container}>
      {columnEntries.map(({ column, articles }, index) => {
        const featuredArticle = articles[0];
        const listArticles = articles.slice(1);

        const categorySlug = featuredArticle?.categoryId?.slug;
        const subCategoryId = column?.subCategory;
        const subCategorySlug = featuredArticle?.subCategoryId?.slug;

        const handleHeaderPress = () => {
          if (categorySlug) {
            if (subCategoryId && subCategorySlug) {
              navigation.navigate(Routes.Category, {
                slug: `${categorySlug}/${subCategorySlug}`,
                title: resolveColumnHeaderTitle(column, featuredArticle),
              });
            } else {
              navigation.navigate(Routes.Category, {
                slug: categorySlug,
                title: resolveColumnHeaderTitle(column, featuredArticle),
              });
            }
          }
        };

        const headerTitle = resolveColumnHeaderTitle(column, featuredArticle);

        return (
          <View key={column?.id || `four-col-${index}`} style={styles.columnContainer}>
            {headerTitle ? (
              <View style={styles.sectionHeader}>
                <NewsTitle
                  title={headerTitle}
                  onPress={handleHeaderPress}
                  disabled={!categorySlug}
                />
              </View>
            ) : null}

            {featuredArticle ? (
              <Pressable
                style={styles.featuredCard}
                onPress={() =>
                  navigation.navigate(Routes.DetailsPage, { slug: featuredArticle.slug })
                }
              >
                <ImageComponent
                  source={{ uri: imageUriSelector(featuredArticle?.image) }}
                  style={styles.featuredImage}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.4)', 'rgba(0, 0, 0, 0.85)']}
                  style={styles.gradientOverlay}
                >
                  <Text style={styles.featuredTitle} numberOfLines={2}>
                    {featuredArticle?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                    {featuredArticle?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                    {featuredArticle?.title}
                  </Text>
                  {featuredArticle?.byline?.name || featuredArticle?.publishedAt ? (
                    <Text style={styles.featuredMeta}>
                      {featuredArticle?.byline?.name
                        ? `${featuredArticle.byline.name.trim()} `
                        : ''}
                      {featuredArticle?.byline?.name && featuredArticle?.publishedAt ? '| ' : ''}
                      {featuredArticle?.publishedAt
                        ? moment(featuredArticle.publishedAt)
                            .locale(selectedLanguage)
                            .format('DD MMMM YYYY')
                        : ''}
                    </Text>
                  ) : null}
                </LinearGradient>
              </Pressable>
            ) : null}

            {listArticles.length > 0 ? (
              <View style={styles.listContainer}>
                {listArticles.map((article, aIdx) => {
                  return (
                    <View key={article?.id || aIdx} style={styles.rowItem}>
                      <Pressable
                        onPress={() =>
                          navigation.navigate(Routes.DetailsPage, { slug: article.slug })
                        }
                      >
                        <ImageComponent
                          source={{ uri: imageUriSelector(article?.image) }}
                          style={styles.rowImage}
                          resizeMode="cover"
                        />
                      </Pressable>
                      <View style={styles.rowTextContainer}>
                        <Pressable
                          onPress={() =>
                            navigation.navigate(Routes.DetailsPage, { slug: article.slug })
                          }
                        >
                          <Text style={styles.rowTitle} numberOfLines={2}>
                            {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                            {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                            {article?.title}
                          </Text>
                        </Pressable>
                        <View style={styles.rowMetaRow}>
                          <CardBottomContainer
                            date={article?.publishedAt}
                            article={article}
                            hideShare={true}
                          />
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
}
