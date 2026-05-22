import { Text, View, Pressable, GestureResponderEvent, TouchableOpacity } from 'react-native';
import { vs } from '@src/utils/scale';
import moment from 'moment';
import ImageComponent from '@src/components/Image';
import { ArticleType } from '@src/types/article';
import { QuoteDetailType } from '@src/types/quotes';
import { InterviewType } from '@src/types/interviews';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';

type NewsItemProps = {
  item: ArticleType | QuoteDetailType | InterviewType;
  onPress?: (event: GestureResponderEvent) => void;
  onBookmark: (id: string) => void;
  onShare: (
    title: string,
    slug: string,
    category: string,
    subCategory: string,
    language: string,
  ) => void;
  getItemSummary: (item: any) => string;
};

const NewsItem = ({ item, onPress, onBookmark, onShare, getItemSummary }: NewsItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <Pressable style={styles.newsItem} onPress={onPress}>
      <ImageComponent
        style={styles.image}
        source={{ uri: item?.image?.sizes?.ld?.filename || item?.image?.filename }}
      />
      <View style={styles.textContainer}>
        <Text style={{ ...styles.title, color: colors.text }} numberOfLines={2}>
          {item?.title}
        </Text>
        <Text
          style={{
            ...styles.title,
            color: colors.text,
            ...styles.itemSummary,
          }}
          numberOfLines={1}
        >
          {getItemSummary(item)}
        </Text>
        <View style={styles.meta}>
          <Text style={{ ...styles.timestamp, color: colors.subCategory }}>
            {moment(item?.createdAt).format('MMM DD, YYYY')}
          </Text>
          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity onPress={() => onBookmark(item?.id)} style={styles.bookmarkButton}>
              <Ionicons name="bookmark" size={vs(15)} color={'#FFBC22'} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                onShare(
                  item.title,
                  item.slug,
                  item?.categoryId?.slug,
                  item?.subCategoryId?.slug,
                  item?.language,
                )
              }
              style={styles.shareButton}
            >
              <Ionicons name={'share-social'} size={vs(15)} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default NewsItem;
