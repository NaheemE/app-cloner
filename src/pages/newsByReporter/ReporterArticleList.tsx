import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import React from 'react';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { useStyles } from './useReporterArticleListStyles';
import { useReporterArticleList } from './useReporterArticleList';
import { ReporterArticleItem } from './ReporterArticleItem';
const ReporterArticleList = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const { newsData, loading, loadMoreLoading, navigation, colors, handleLoadMore, showLoadMore } =
    useReporterArticleList(slug);
  const styles = useStyles();
  if (!newsData?.docs?.length) {
    return null;
  }
  return (
    <View style={styles.mainContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.header}>{t('ARTICLES')}</Text>
        <View style={styles.container}>
          {loading ? (
            <ActivityIndicator size={'small'} />
          ) : newsData?.docs.length > 0 ? (
            newsData?.docs.map((item, index) => (
              <ReporterArticleItem
                key={index}
                item={item}
                index={index}
                navigation={navigation}
                isArticle={true}
              />
            ))
          ) : (
            <Text>{t('NO_ARTICLES_AVAILABLE')}</Text>
          )}
        </View>
      </View>
      {showLoadMore && (
        <View style={styles.loadMoreContainer}>
          <LoadMoreButton loading={loadMoreLoading} onLoadMore={handleLoadMore} />
        </View>
      )}
    </View>
  );
};
export default ReporterArticleList;
