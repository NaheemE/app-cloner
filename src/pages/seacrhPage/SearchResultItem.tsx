import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';
import ImageComponent from '@src/components/Image';
import moment from 'moment';
import { ArticleType } from '@src/types/article';
import { cleanText } from '@src/utils';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface SearchResultItemProps {
  item: ArticleType;
  onPress: (slug: string) => void;
}

export const SearchResultItem = ({ item, onPress }: SearchResultItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage } = useAppSelector((state) => state.language);

  return (
    <Pressable key={item?._id} style={styles.newsItem} onPress={() => onPress(item.slug)}>
      <ImageComponent
        source={{ uri: imageUriSelector(item?.image) }}
        resizeMode="cover"
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text style={{ ...styles.title, color: colors.text }} numberOfLines={3}>
          {cleanText(item.title)}
        </Text>
        <CategoryBlock
          leftText={item?.categoryId?.name?.[selectedLanguage]}
          rightText={item?.subCategoryId?.name?.[selectedLanguage]}
          leftTextStyle={[styles.category, { color: colors.text }]}
          rightTextStyle={[styles.subCategory, { color: colors.text }]}
        />
        <Text style={styles.timestamp}>{moment(item.publishedAt).fromNow()}</Text>
      </View>
    </Pressable>
  );
};
