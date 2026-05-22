import { FeaturedGridLayoutType, NavigationProp } from '@src/types';
import { Pressable, Text, View } from 'react-native';
import { useStyles } from './useStyles';
import { useFeaturedGrid } from './useFeaturedGrid';
import { vs } from '@src/utils';
import { CardBottomContainer, ImageComponent } from '@src/components';
import TitleTag from '@src/components/TitleTag';
import { Routes } from '@src/route';
import { useNavigation } from '@react-navigation/native';
import NewsTitle from '@src/components/newsTitle';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface FeaturedGridLayoutBlockProps {
  block: FeaturedGridLayoutType;
  pageSlug: string;
}

const FeaturedGridLayout = ({ block, pageSlug }: FeaturedGridLayoutBlockProps) => {
  const styles = useStyles();
  const navigation = useNavigation<NavigationProp>();
  const { data, selectedLanguage } = useFeaturedGrid(block, pageSlug);
  const featuredArticle = data[0];
  const { t } = useTranslation();

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <NewsTitle
        title={block?.title}
        showViewMore
        moreText={t('VIEW_MORE')}
        onMorePress={() =>
          navigation.navigate(Routes.Category, {
            slug: data[0]?.categoryId?.slug,
            title: data[0]?.categoryId?.name?.[selectedLanguage],
          })
        }
      />

      <Pressable
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: featuredArticle?.slug })}
        style={{ marginBottom: vs(20), borderRadius: vs(15), overflow: 'hidden' }}
      >
        <ImageComponent
          source={{
            uri: imageUriSelector(featuredArticle?.image),
          }}
          style={styles.newsImage}
          isBackground={true}
        >
          <LinearGradient colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.8)']} style={{ flex: 1 }}>
            <View style={styles.gradientWrapper}>
              <Text style={styles.featuredTitle} numberOfLines={3}>
                {featuredArticle?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                {featuredArticle?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                {featuredArticle?.title}
              </Text>
            </View>
          </LinearGradient>
        </ImageComponent>
      </Pressable>

      {data?.slice(1)?.map((item, index) => (
        <Pressable
          key={item?.slug || index}
          onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
          style={{ paddingRight: vs(10), marginBottom: vs(20) }}
        >
          <ImageComponent
            source={{ uri: imageUriSelector(item?.image) }}
            style={styles.newsImage}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
              {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
              {item?.title}
            </Text>
          </View>
          <View style={{ marginLeft: vs(10) }}>
            <CardBottomContainer
              category={item?.categoryId?.name?.[selectedLanguage]}
              article={item}
            />
          </View>
        </Pressable>
      ))}
    </View>
  );
};

export default FeaturedGridLayout;
