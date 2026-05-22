import { ActivityIndicator, Text, View } from 'react-native';
import React from 'react';
import NameCard from './nameCard';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { useStyles } from './useReporterNewsListStyles';
import { useReporterNewsList } from './useReporterNewsList';
import { ReporterArticleItem } from './ReporterArticleItem';

const ReporterNewsList = ({ slug }: { slug: string }) => {
  const {
    newsData,
    loading,
    loadMoreLoading,
    profilePic,
    reporterName,
    handleLoadMore,
    showLoadMore,
    navigation,
    colors,
  } = useReporterNewsList(slug);

  const styles = useStyles();

  return (
    <View style={styles.mainContainer}>
      <View style={styles.contentContainer}>
        <NameCard reporterName={reporterName} profileImage={profilePic} />
        <View style={styles.container}>
          {loading ? (
            <ActivityIndicator size={'small'} />
          ) : newsData?.docs.length > 0 ? (
            newsData?.docs.map((item, index) => (
              <ReporterArticleItem key={index} item={item} index={index} navigation={navigation} />
            ))
          ) : (
            <></>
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

export default ReporterNewsList;
