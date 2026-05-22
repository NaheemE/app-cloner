import { Text, TouchableOpacity, View } from 'react-native';
import { useStyles } from './useStyles';
import ImageComponent from '../Image';
import QuotesBlue from '@assets/icons/blueQuotes.svg';
import Quotes from '@assets/icons/quotes.svg';
import { vs } from '@src/utils';
import { NavigationProp, QuoteDetailType } from '@src/types';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const QuotesCard = ({ item, inverted = false }: { item: QuoteDetailType; inverted?: boolean }) => {
  const styles = useStyles(inverted);
  const navigation = useNavigation<NavigationProp>();

  const content = () => (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
    >
      <View style={inverted && styles.imgWrapper}>
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.img} />
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {item?.title}
      </Text>
      {item?.byline?.name && <Text style={styles.summary}>{item?.byline?.name}</Text>}
      <View style={styles.seperator} />
      <View style={styles.quotesWrapper}>
        {[1, 2].map((_, index) =>
          inverted ? (
            <QuotesBlue width={vs(20)} height={vs(20)} key={index} />
          ) : (
            <Quotes width={vs(20)} height={vs(20)} key={index} />
          ),
        )}
      </View>
      <Text style={styles.summary} numberOfLines={6} ellipsizeMode="tail">
        {item?.summary}
      </Text>
    </TouchableOpacity>
  );

  if (!inverted) return content();

  return <View style={{ position: 'relative', paddingTop: vs(55) }}>{content()}</View>;
};

export default QuotesCard;
