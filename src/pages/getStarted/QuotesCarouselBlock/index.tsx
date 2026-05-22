import { useWindowDimensions, View } from 'react-native';
import { useStyles } from './useStyles';
import NewsTitle from '@src/components/newsTitle';
import { NavigationProp, QuotesCarouselBlockType } from '@src/types';
import QuotesCard from '@src/components/quotesCard';
import { useQuotesCarousel } from './useQuotesCarousel';
import Carousel from 'react-native-reanimated-carousel';
import { vs } from '@src/utils';
import { PanGesture } from 'react-native-gesture-handler';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';

interface QuotesCarouselBlockProps {
  block: QuotesCarouselBlockType;
  pageSlug: string;
}

const QuotesCarouselBlock = ({ block, pageSlug }: QuotesCarouselBlockProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  const { quotes, selectedLanguage } = useQuotesCarousel(block, pageSlug);
  const { width: WIDTH } = useWindowDimensions();
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <NewsTitle
        title={block?.title}
        showViewMore
        moreText={t('VIEW_MORE')}
        onMorePress={() =>
          navigation.navigate(Routes.Category, {
            slug: quotes[0]?.categoryId?.slug,
            title: quotes[0]?.categoryId?.name?.[selectedLanguage],
          })
        }
      />
      <QuotesCard item={quotes?.[0]} />
      <Carousel
        data={quotes?.slice(1)}
        renderItem={({ item, index }) => <QuotesCard item={item} inverted />}
        width={WIDTH - vs(20)}
        autoPlay
        autoPlayInterval={4000}
        height={vs(375)}
        onConfigurePanGesture={(panGesture: PanGesture) => {
          panGesture.activeOffsetX([-10, 10]);
        }}
      />
    </View>
  );
};
export default QuotesCarouselBlock;
