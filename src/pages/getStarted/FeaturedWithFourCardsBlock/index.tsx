import { FeaturedWithFourCardsBlockType, NavigationProp } from '@src/types';
import { Pressable, Text, View } from 'react-native';
import { useStyles } from './useStyles';
import { useFeaturedWithFourCards } from './useFeaturedWithFourCards';
import { vs } from '@src/utils';
import NewsTitle from '@src/components/newsTitle';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface FeaturedWithFourCardsBlockProps {
  block: FeaturedWithFourCardsBlockType;
  pageSlug: string;
}

const FeaturedWithFourCardsBlock = ({ block, pageSlug }: FeaturedWithFourCardsBlockProps) => {
  const styles = useStyles();
  const navigation = useNavigation<NavigationProp>();
  const { data } = useFeaturedWithFourCards(block, pageSlug);

  const ArticleItem = ({ item, halfWidth }: { item: {}; halfWidth?: boolean }) => (
    <Pressable
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
      style={{ width: halfWidth ? '48%' : '100%' }}
    >
      <ImageComponent
        source={{
          uri: imageUriSelector(item?.image),
        }}
        style={{ ...styles.img, height: halfWidth ? vs(140) : vs(200) }}
      />
      <Text style={styles.featuredTitle} numberOfLines={3}>
        {item?.title}
      </Text>
    </Pressable>
  );

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <NewsTitle title={block?.title} />
      <ArticleItem item={data[0]} />
      <View style={styles.listWrapper}>
        {data.slice(1).map((item, index) => {
          return <ArticleItem key={item?.id || index} item={item} halfWidth={true} />;
        })}
      </View>
    </View>
  );
};

export default FeaturedWithFourCardsBlock;
