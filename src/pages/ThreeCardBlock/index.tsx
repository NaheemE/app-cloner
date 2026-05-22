import { Text, View, Dimensions, Pressable } from 'react-native';
import { ThreeCardBlockType, ThreeCardImageCardTypes } from '@src/types/page';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { vs } from '@src/utils';
import { useStyles } from './useStyles';
import { useThreeCardBlock } from './useThreeCardBlock';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const { width } = Dimensions.get('window');

const ThreeCardBlock = ({ block }: { block: ThreeCardBlockType }) => {
  const { centerImage, storyImage, openPhotoStories } = useThreeCardBlock({ block });
  const styles = useStyles();

  const swiperItem = ({ item }: { item: ThreeCardImageCardTypes }) => {
    return (
      <View style={styles.slideWrapper}>
        <ImageComponent
          style={styles.swiperItem}
          source={{ uri: imageUriSelector(item?.image) }}
          isBackground={true}
        >
          <View style={styles.overlay} />
          <Text style={styles.sliderTitle}>{item?.title}</Text>
        </ImageComponent>
      </View>
    );
  };

  return (
    <View>
      <View style={{ paddingVertical: vs(10) }}>
        <SwiperFlatList
          autoplay
          autoplayLoop
          showPagination
          data={block.imageCards}
          paginationStyleItem={styles.paginationStyleItem}
          paginationActiveColor="#EC2222"
          paginationDefaultColor="#fff"
          renderItem={swiperItem}
          style={{ width: width }}
        />
      </View>
      <View style={styles.imgContainer}>
        <ImageComponent source={{ uri: imageUriSelector(centerImage) }} style={styles.imgstyle} />
      </View>
      <View style={styles.storiesContainer}>
        <Pressable onPress={openPhotoStories}>
          <ImageComponent
            source={{ uri: imageUriSelector(storyImage?.bgImage) }}
            style={styles.imgstyle}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default ThreeCardBlock;
