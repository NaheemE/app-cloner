import { View, Text, Pressable } from 'react-native';
import FastImage from 'react-native-fast-image';
import Config from 'react-native-config';
import moment from 'moment';
import TitleTag from '@src/components/TitleTag';
import { cleanText } from '@src/utils';
import { useStyles } from './useStyles';
import { useAppSelector } from '@src/slice';
import { useTranslation } from 'react-i18next';

const placeholder = require('@src/assets/imgs/placeholderText.jpg');
const podImg = require('@src/assets/imgs/podcast.png');

interface SubCategoryItemProps {
  item: any;
  onPress: (item: any) => void;
  isPodcast?: boolean;
}

const SubCategoryItem = ({ item, onPress, isPodcast }: SubCategoryItemProps) => {
  const styles = useStyles();
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const { t } = useTranslation();

  const getImageSource = () => {
    if (isPodcast) {
      const filename = item?.thumbnail?.url || item?.thumbnail?.sizes?.md?.filename;
      if (filename) {
        return {
          uri: `${Config.PUBLIC_IMG_STORE_URL}/${filename.replace('/media/', '')}`,
          priority: FastImage.priority.high,
          cache: FastImage.cacheControl.immutable,
        };
      }
      return podImg;
    }

    // Normal News Item
    const filename = item?.image?.filename || item?.thumbnail?.sizes?.md?.filename;
    if (filename) {
      return {
        uri: `${Config.PUBLIC_IMG_STORE_URL}/${filename.replace('/media/', '')}`,
        priority: FastImage.priority.high,
        cache: FastImage.cacheControl.immutable,
      };
    }
    return placeholder;
  };

  return (
    <Pressable style={styles.newsItem} onPress={() => onPress(item)}>
      <FastImage source={getImageSource()} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={3}>
          {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
          {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
          {cleanText(item.title)}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.timestamp}>
            {isPodcast
              ? moment(item.createdAt)?.format('MMMM DD, YYYY')
              : item?.author
              ? item?.author
              : item?.interviewee
              ? item?.interviewee
              : moment(item.publishedAt).format('MMMM DD, YYYY')}
          </Text>
          <Text style={styles.category}>
            {item?.position
              ? item?.position
              : item?.interviewee
              ? 'INTERVIEWEE'
              : item?.categoryId?.name?.[selectedLanguage]}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default SubCategoryItem;
