import { Pressable, View, Text } from 'react-native';
import ImageComponent from '@src/components/Image';
import TitleTag from '@src/components/TitleTag';
import CategoryTimeContainer from '@src/components/CategoryTimeContainer/CategoryTimeContainer';
import { Routes } from '@src/route';
import { useStyles } from './useStyles';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface ArticleListItemProps {
  article: any;
  navigation: any;
}

export const ArticleListItem = ({ article, navigation }: ArticleListItemProps) => {
  const styles = useStyles();
  const { t } = useTranslation();

  return (
    <Pressable
      key={article.id}
      style={styles.articleContainer}
      onPress={() => navigation.push(Routes.DetailsPage, { slug: article.slug })}
    >
      <View style={styles.middleContainer}>
        <View style={styles.detailsContainer}>
          <View>
            <Text style={styles.articleTitle} numberOfLines={2}>
              {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
              {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
              {article.title}
            </Text>
            <Text numberOfLines={2} style={styles.description}>
              {article.summary}
            </Text>
          </View>
          <CategoryTimeContainer
            categoryId={article.categoryId}
            subCategoryId={article.subCategoryId}
          />
        </View>
        <View style={styles.imgContainer}>
          <ImageComponent
            source={{ uri: imageUriSelector(article?.image) }}
            style={styles.articleImage}
          />
        </View>
      </View>
    </Pressable>
  );
};
