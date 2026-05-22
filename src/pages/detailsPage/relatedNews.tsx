import { Text, View, FlatList, Pressable } from 'react-native';
import ImageComponent from '@src/components/Image';
import { useStyles } from './relatedNewsStyles';
import { useRelatedNews } from './useRelatedNews';
import { useTranslation } from 'react-i18next';

const RelatedNews = ({ ids }: { ids: any }) => {
  const { t } = useTranslation();
  const { news, onNewsPress } = useRelatedNews(ids);
  const styles = useStyles();

  const renderNews = ({ item }: { item: any }) => (
    <Pressable key={item?._id} style={styles.newsItem} onPress={() => onNewsPress(item)}>
      <ImageComponent source={{ uri: item?.image?.filename }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.Rtitle} numberOfLines={3}>
          {item.title}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('RELATED_NEWS')}</Text>
      <FlatList
        data={news}
        renderItem={renderNews}
        scrollEnabled={false}
        keyExtractor={(item, index) => String(index)}
      />
    </View>
  );
};
export default RelatedNews;
