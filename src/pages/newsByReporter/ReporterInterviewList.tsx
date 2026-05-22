import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import React from 'react';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { useStyles } from './useReporterInterviewListStyles';
import { useReporterInterviewList } from './useReporterInterviewList';
import { ReporterArticleItem } from './ReporterArticleItem';
const ReporterInterviewList = ({ slug }: { slug: string }) => {
  const { t } = useTranslation();
  const { newsData, loading, loadMoreLoading, navigation, colors, handleLoadMore, showLoadMore } =
    useReporterInterviewList(slug);
  const styles = useStyles();
  if (!newsData?.docs?.length) {
    return null;
  }
  return (
    <View style={styles.mainContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.header}>{t('INTERVIEWS')}</Text>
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
                isInterview={true}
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
export default ReporterInterviewList;
