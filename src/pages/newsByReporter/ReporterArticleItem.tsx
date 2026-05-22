import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import moment from 'moment';
import ImageComponent from '@src/components/Image';
import { Routes } from '@src/route';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useReporterArticleListStyles';

interface ReporterArticleItemProps {
  item: any;
  index: number;
  navigation: any;
  isInterview?: boolean;
  isArticle?: boolean;
}

export const ReporterArticleItem = ({
  item,
  index,
  navigation,
  isInterview = false,
  isArticle = false,
}: ReporterArticleItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  const getNavigationParams = () => {
    if (isInterview) {
      return { slug: item.slug, interview: true };
    }
    if (isArticle) {
      return { slug: item.slug, fromArticles: true };
    }
    return { slug: item.slug };
  };

  return (
    <Pressable
      key={index}
      style={styles.newsItem}
      onPress={() => navigation.push(Routes.DetailsPage, getNavigationParams())}
    >
      <ImageComponent
        source={{
          uri: item?.image?.sizes?.ld?.filename || item?.image?.filename,
        }}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={3}>
          {item.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.timestamp}>
            {moment(item?.publishedAt).format('MMMM DD, YYYY, hh:mm A')}
          </Text>
          <Text style={styles.category}>{item?.categoryId?.name}</Text>
        </View>
      </View>
    </Pressable>
  );
};
