import { Pressable, Text, View } from 'react-native';
import NewsTitle from '@src/components/newsTitle';
import { Routes } from '@src/route';
import ImageComponent from '@src/components/Image';
import moment from 'moment';
import { useStyles } from './useStyles';
import { usePaginatedNewsListBlock } from './usePaginatedNewsListBlock';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const PaginatedNewsListBlock = ({ block }: any) => {
  const { data, navigation, onTitlePress } = usePaginatedNewsListBlock({ block });
  const styles = useStyles();

  return (
    <View style={styles.container}>
      <NewsTitle title={block?.title} onPress={onTitlePress} />
      <View>
        {data?.map((item: any, index: number) => (
          <RenderItem
            key={item?.id || index}
            item={item}
            index={index}
            navigation={navigation}
            styles={styles}
          />
        ))}
      </View>
    </View>
  );
};

const RenderItem = ({ item, index, navigation, styles }: any) => {
  return (
    <Pressable
      key={index}
      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
      style={styles.itemContainer}
    >
      <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.imageStyle} />
      <View style={styles.leftDiv}>
        <Text style={styles.titleText} numberOfLines={3}>
          {item?.title}
        </Text>
        <Text style={styles.subText}>{moment(item?.publishedAt).format('MMMM DD, YYYY')}</Text>
      </View>
    </Pressable>
  );
};

export default PaginatedNewsListBlock;
