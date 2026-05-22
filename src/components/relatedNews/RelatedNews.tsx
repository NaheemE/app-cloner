import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import NewsTitle from '../newsTitle';
import ImageComponent from '../Image';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { useEffect, useState } from 'react';
import { fetchRelatedNews } from '@src/services';
import { ArticleType } from '@src/types';
import { useTranslation } from 'react-i18next';
import { vs } from '@src/utils';

interface RelatedNewsProps {
  currentNewsSlug: string;
}

const RelatedNews: React.FC<RelatedNewsProps> = ({ currentNewsSlug }) => {
  const [news, setNews] = useState<ArticleType[]>([]);
  const navigation = useNavigation<any>();
  const styles = useStyles();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  useEffect(() => {
    const getRelatedNews = async () => {
      try {
        const response = await fetchRelatedNews({ slug: currentNewsSlug, limit: 8 });
        setNews(response);
      } catch (error) {
        console.log('Details page Related news error', error);
      }
    };
    getRelatedNews();
  }, []);

  if (!currentNewsSlug) {
    return null;
  }

  return (
    <View style={{ marginTop: vs(15) }}>
      <NewsTitle title={t('RELATED_NEWS')} />
      {news.map((item, index) => (
        <Pressable
          key={index}
          style={styles.newsItem}
          onPress={() => {
            navigation.push('DetailsPage', { slug: item.slug });
          }}
        >
          <ImageComponent source={{ uri: item?.image?.filename }} style={styles.image} />
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={3}>
              {item?.title}
            </Text>
            <View style={styles.meta}>
              <Text style={styles.category}>{item?.categoryId?.name?.[selectedLanguage]}</Text>
              <View style={styles.verticalLine} />
              <Text style={styles.subCategory}>
                {item?.subCategoryId?.name?.[selectedLanguage]}
              </Text>
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
};

export default RelatedNews;
