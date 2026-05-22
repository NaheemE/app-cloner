import { View, Text, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useStyles } from './useStyles';
import ImageComponent from '../Image';
import CategoryTimeContainer from '../CategoryTimeContainer/CategoryTimeContainer';
import TitleTag from '../TitleTag';
import CardBottomContainer from '../CardBottomContainer/CardBottomContainer';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface NewsCardProps {
  item: any;
  showBottomContainer?: boolean;
}

const NewsCard = ({ item, showBottomContainer = true }: NewsCardProps) => {
  const navigation = useNavigation<NavigationProp>();
  const styles = useStyles();
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
      style={styles.cardContainer}
    >
      <ImageComponent
        source={{ uri: imageUriSelector(item?.image) }}
        style={styles.newsImage}
        alt={item?.image?.alt}
      />
      <View style={styles.textContainer}>
        <CategoryTimeContainer categoryId={item.categoryId} subCategoryId={item.subCategoryId} />
        <Text style={styles.title} numberOfLines={3}>
          {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
          {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
          {item.title}
        </Text>
        {showBottomContainer && (
          <CardBottomContainer readTime={Number(item?.readTime)} article={item} />
        )}
      </View>
    </Pressable>
  );
};

export default NewsCard;
