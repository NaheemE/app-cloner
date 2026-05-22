import { View, Text, Pressable, GestureResponderEvent } from 'react-native';
import ImageComponent from '@src/components/Image';
import TitleTag from '@src/components/TitleTag';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import { timeAgo } from '@src/utils/timeAgo';
import { ArticleListType } from '@src/types/type';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

interface CategoryArticleCardProps {
  article: ArticleListType;
  onPress: (event: GestureResponderEvent) => void;
  onCategoryPress: () => void;
  showSeparator?: boolean;
}

const CategoryArticleCard = ({
  article,
  onPress,
  onCategoryPress,
  showSeparator = false,
}: CategoryArticleCardProps) => {
  const styles = useStyles();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  return (
    <Pressable onPress={onPress}>
      <View style={styles.articleContainer}>
        <ImageComponent
          source={{
            uri: article?.image?.sizes?.ld?.filename || article?.image?.filename,
          }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.textContainer}>
          <Text style={styles.title} numberOfLines={3}>
            {article?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {article?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {article?.title}
          </Text>
          <Text style={styles.summary} numberOfLines={4}>
            {article?.summary}
          </Text>
          <CategoryBlock
            leftText={timeAgo(article?.publishedAt)}
            leftTextStyle={styles.meta}
            rightText={article?.categoryId?.name?.[selectedLanguage]}
            onPressRight={onCategoryPress}
            rightTextStyle={styles.meta}
            seperatorStyle={styles.verticalLine}
          />
        </View>
      </View>
      {showSeparator && <View style={styles.separatorLine} />}
    </Pressable>
  );
};

export default CategoryArticleCard;
