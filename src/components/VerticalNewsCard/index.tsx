import { View, Text, Pressable, StyleProp, ViewStyle, ImageStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import ImageComponent from '../Image';
import CategoryTimeContainer from '../CategoryTimeContainer/CategoryTimeContainer';
import TitleTag from '../TitleTag';
import CardBottomContainer from '../CardBottomContainer/CardBottomContainer';
import { NavigationProp } from '@src/types/common';
import { useStyles } from './useStyles';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface VerticalNewsCardProps {
  item: any;
  onPress?: () => void;
  showCategoryTime?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  numberOfLines?: number;
  showReadTime?: boolean;
  titleSize?: number;
}

const VerticalNewsCard = ({
  item,
  onPress,
  showCategoryTime = true,
  containerStyle,
  imageStyle,
  numberOfLines = 3,
  showReadTime = true,
  titleSize = 14,
}: VerticalNewsCardProps) => {
  const styles = useStyles(titleSize);
  const navigation = useNavigation<NavigationProp>();
  const { t } = useTranslation();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
    }
    navigation.push(Routes.DetailsPage, { slug: item.slug });
  };

  return (
    <Pressable style={[styles.cardContainer, containerStyle]} onPress={handlePress}>
      <ImageComponent
        source={{ uri: imageUriSelector(item?.image) }}
        style={[styles.img, imageStyle]}
        resizeMode="cover"
      />
      <View style={styles.textContainer}>
        <View>
          {showCategoryTime && (
            <CategoryTimeContainer categoryId={item.categoryId} subCategoryId={item.subCategoryId} />
          )}
          <Text style={styles.titleText} numberOfLines={numberOfLines}>
            {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
            {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
            {item?.title}
          </Text>
        </View>
        {showReadTime && <CardBottomContainer readTime={Number(item?.readTime)} article={item} />}
      </View>
    </Pressable>
  );
};

export default VerticalNewsCard;
