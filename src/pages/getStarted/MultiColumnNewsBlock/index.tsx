import { MultiColumnNewsBlockType, NavigationProp } from '@src/types';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';
import { useStyles } from './useStyles';
import { useMultiColumnNews } from './useMultiColumnNews';
import { vs } from '@src/utils';
import NewsTitle from '@src/components/newsTitle';
import { ImageComponent } from '@src/components';
import { Routes } from '@src/route';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native-gesture-handler';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface MultiColumnNewsBlockProps {
  block: MultiColumnNewsBlockType;
  pageSlug: string;
}

const MultiColumnNewsBlock = ({ block, pageSlug }: MultiColumnNewsBlockProps) => {
  const styles = useStyles();
  const { data, categoriesData, handleSubCategoryClick, selectedSubCategory } = useMultiColumnNews(
    block,
    pageSlug,
  );
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <View style={styles.titleWrapper}>
        <NewsTitle title={block?.title ?? ''} noMargin />
        <Text style={styles.titleText}>{selectedSubCategory?.name?.toUpperCase()}</Text>
      </View>
      <ScrollView
        contentContainerStyle={{
          flexDirection: 'row',
          columnGap: vs(7),
        }}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      >
        {categoriesData?.map((item) => {
          return (
            <TouchableOpacity
              style={styles.categoriesBtn}
              activeOpacity={0.7}
              onPress={() => handleSubCategoryClick(item)}
              key={item?._id}
            >
              <Text style={styles.subCategoriesText}>{item?.name}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <View style={{ marginTop: vs(15) }}>
        {data?.map((item) => {
          return (
            <View key={item?._id}>
              <Pressable
                onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
              >
                <ImageComponent
                  source={{ uri: imageUriSelector(item?.image) }}
                  style={styles.newsImage}
                />
                <View style={styles.textContainer}>
                  <Text style={styles.title} numberOfLines={3}>
                    {item?.title}
                  </Text>
                </View>
              </Pressable>
              <Text style={styles.subText}>{selectedSubCategory?.name.toUpperCase()}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default MultiColumnNewsBlock;
