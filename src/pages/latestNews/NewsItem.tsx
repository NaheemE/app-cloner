import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';
import ImageComponent from '@src/components/Image';
import moment from 'moment';
import { Routes } from '@src/route';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';

interface NewsItemProps {
  item: any;
  index: number;
  isArticles: boolean;
  isInterviews: boolean;
  navigation: any;
}

export const NewsItem = ({ item, index, isArticles, isInterviews, navigation }: NewsItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);

  return (
    <Pressable
      key={index}
      style={styles.newsItem}
      onPress={() => {
        navigation.navigate(Routes.DetailsPage, {
          slug: item?.slug,
          ...(isArticles ? { fromArticles: true } : isInterviews ? { interview: true } : null),
        });
      }}
    >
      <ImageComponent
        source={{ uri: item?.image?.sizes?.ld?.filename ?? item?.image?.filename }}
        style={styles.image}
      />
      <View
        style={[
          styles.textContainer,
          { justifyContent: isArticles ? 'flex-start' : 'space-between' },
        ]}
      >
        <Text style={styles.title} numberOfLines={3}>
          {item.title}
        </Text>
        <View style={styles.categoryContainer}>
          <Text style={{ ...styles.category, color: colors.subCategory }} numberOfLines={3}>
            {item?.categoryId?.name
              ? item?.categoryId?.name?.[selectedLanguage]
              : item?.author
              ? item?.author
              : item?.interviewee}
          </Text>
          {!isArticles && (
            <Text
              style={{
                ...styles.category,
                ...styles.categorySub,
              }}
            >
              {isInterviews ? 'INTERVIEWEE' : item?.subCategoryId?.name?.[selectedLanguage]}
            </Text>
          )}
        </View>

        {!isArticles && isInterviews && (
          <Text style={styles.timestamp}>
            {moment(item?.publishedAt ? item?.publishedAt : item?.createdAt)?.format(
              'MMMM DD, YYYY',
            )}
          </Text>
        )}
      </View>
    </Pressable>
  );
};
