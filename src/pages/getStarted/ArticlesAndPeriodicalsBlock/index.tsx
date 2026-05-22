import SwiperFlatList from 'react-native-swiper-flatlist';
import { Image, Pressable, Text, View } from 'react-native';
import { ArticlesAndPeriodicalsBlockType } from '@src/types/page';
import { Routes } from '@src/route';
import NewsTitle from '@src/components/newsTitle';
import { useStyles } from './useStyles';
import { useArticlesAndPeriodicalsBlock } from './useArticlesAndPeriodicalsBlock';
import { useTranslation } from 'react-i18next';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const quote = require('@src/assets/imgs/quotes.png');

export default function ArticlesAndPeriodicalsBlock({
  block,
}: {
  block: ArticlesAndPeriodicalsBlockType;
}) {
  const { quotes, navigation } = useArticlesAndPeriodicalsBlock({ block });
  const styles = useStyles();
  const { t } = useTranslation();

  const renderCard = ({ item }: { item: any }) => (
    <Pressable
      key={item?.id}
      style={styles.cardWrapper}
      onPress={() =>
        navigation.navigate(Routes.DetailsPage, {
          slug: item?.slug,
          fromArticles: true,
        })
      }
    >
      <ImageComponent
        source={{
          uri: imageUriSelector(item?.image),
        }}
        style={styles.cardImg}
        resizeMode="cover"
      />
      <View style={{ ...styles.cardImg, backgroundColor: '#24242499' }} />
      <View style={styles.cardContainer}>
        <Text style={styles.cardName}>{item.title}</Text>
        <Text style={styles.positionText}>{item.position}</Text>
        <View style={styles.line} />
        <Image source={quote} style={styles.quoteIcon} resizeMode="contain" />
        <Text style={styles.quotesText} numberOfLines={4}>
          {item.quote}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.main}>
      <View style={styles.titleContainer}>
        <NewsTitle
          title={
            block?.title === 'Articles & Periodicals' ? t('ARTICLES_PERIODICALS') : block?.title
          }
          textColor="white"
          onPress={() => {
            const title = block?.title === 'Articles & Periodicals' ? 'Articles' : block?.title;
            navigation.navigate(Routes.NewsListSection, { title });
          }}
        />
      </View>
      <SwiperFlatList
        autoplay
        autoplayLoop
        data={quotes}
        renderItem={renderCard}
        keyExtractor={(item) => item?.id}
      />
    </View>
  );
}
