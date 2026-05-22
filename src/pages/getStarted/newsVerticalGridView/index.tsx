import React from 'react';
import { View, FlatList } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { NewsListBlockType } from '@src/types/page';
import NewsCard from '@src/components/NewsCard';
import { useStyles } from './useStyles';
import { useNewsVerticalGridView } from './useNewsVerticalGridView';

interface NewsVerticalGridViewProps {
  block: NewsListBlockType;
  pageSlug: string;
}

const NewsVerticalGridView = ({ block, pageSlug }: NewsVerticalGridViewProps) => {
  const { data, navigateToCategory } = useNewsVerticalGridView({ block, pageSlug });
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <NewsTitle noMargin title={block?.title} onPress={() => navigateToCategory(block?.title)} />
      </View>
      <FlatList
        data={data}
        renderItem={({ item }) => <NewsCard item={item} showBottomContainer={false} />}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

export default NewsVerticalGridView;
