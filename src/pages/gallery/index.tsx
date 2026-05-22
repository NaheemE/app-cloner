import { FlatList, Pressable, Text, View, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@src/route';
import Header from '@src/components/header/header';
import { NavigationProp } from '@src/types/common';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { PhotoStoryType } from '@src/types/photoStory';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from './useStyles';
import { useGallery } from './useGallery';
import { useTranslation } from 'react-i18next';
import { ImageComponent } from '@src/components';
import { imageUriSelector } from '@src/utils/imageUriSelector';

const Gallery = () => {
  const { photoStories, loading, showLoadMore, handleLoadMore } = useGallery();
  const navigation = useNavigation<NavigationProp>();
  const styles = useStyles();
  const { t } = useTranslation();

  const renderStories = ({ item }: { item: PhotoStoryType }) => (
    <Pressable
      key={item?.id}
      style={styles.storiesContainer}
      onPress={() => navigation.navigate(Routes.PhotoStoriesPage, { slug: item?.slug })}
    >
      <ImageComponent
        source={{
          uri: imageUriSelector(item?.image || item?.thumbnail),
        }}
        resizeMode="cover"
        style={styles.img}
      />
      <Text style={styles.title}>{item?.title}</Text>
      <View style={styles.categoryContainer}>
        <CategoryBlock
          leftText={t('PHOTO_STORIES')}
          rightText={t('NEWS_IN_PICS')}
          leftTextStyle={styles.leftTextStyle}
          rightTextStyle={styles.rightTextStyle}
          seperatorStyle={styles.hLine}
        />
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header back />
      <ScrollView style={styles.container}>
        <Text style={styles.mainTitle}>{t('PHOTO_STORIES')}</Text>
        <View style={styles.listContainer}>
          <FlatList
            data={photoStories?.docs}
            renderItem={renderStories}
            scrollEnabled={false}
            keyExtractor={(item) => item?.id}
          />
        </View>
        {showLoadMore && (
          <View style={styles.loadMoreContainer}>
            <LoadMoreButton loading={loading} onLoadMore={handleLoadMore} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Gallery;
