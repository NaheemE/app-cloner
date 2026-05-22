import React from 'react';
import { FlatList, View } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { NewsListBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useNewsListBlockServer } from './useNewsListBlockServer';
import { NewsCard } from './NewsCard';

interface NewsListBlockServerProps {
  block: NewsListBlockType;
  pageSlug: string;
}

const NewsListBlockServer = ({ block, pageSlug }: NewsListBlockServerProps) => {
  const { data, navigation, navigateToCategory } = useNewsListBlockServer({ block, pageSlug });
  const styles = useStyles();

  return (
    <View>
      <View style={styles.newsTitleContainer}>
        <NewsTitle
          noMargin
          title={block?.title}
          color="red"
          onPress={() => navigateToCategory(block?.title)}
        />
      </View>
      <FlatList
        data={data}
        renderItem={({ item }) => <NewsCard item={item} navigation={navigation} />}
        keyExtractor={(item, index) => index.toString()}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

export default NewsListBlockServer;
