import { Pressable, Text } from 'react-native';
import React from 'react';
import { useStyles } from './useStyles';

type Props = {
  loading: boolean;
  onLoadMore: () => void;
};

const LoadMoreButton = ({ loading, onLoadMore }: Props) => {
  const styles = useStyles();
  return (
    <Pressable onPress={onLoadMore} disabled={loading} style={styles.loadMoreBtn}>
      <Text style={styles.loadMoreText}>{loading ? 'Loading...' : 'Load More'}</Text>
    </Pressable>
  );
};

export default LoadMoreButton;
