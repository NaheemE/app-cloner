import { View, Dimensions, TouchableOpacity, Text } from 'react-native';
import { SidebarNewsGridBlockType } from '@src/types/page';
import { vs } from '@src/utils/scale';
import NewsTitle from '@src/components/newsTitle';
import Carousel from 'react-native-reanimated-carousel';
import { Routes } from '@src/route';
import { useStyles } from './useStyles';
import { useSideBarNewsGridBlock } from './useSideBarNewsGridBlock';
import { ImageComponent } from '@src/components';
import LinearGradient from 'react-native-linear-gradient';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export default function SideBarNewsGridBlock({
  block,
  pageSlug,
}: {
  block: SidebarNewsGridBlockType;
  pageSlug: string;
}) {
  const { data, navigation, onTitlePress, carouselData } = useSideBarNewsGridBlock({
    block,
    pageSlug,
  });
  const styles = useStyles();
  const { width } = Dimensions.get('window');
  const { colors } = useTheme() as CustomTheme;

  if (!data?.length || data[0] === null) {
    return null;
  }

  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <NewsTitle
        title={block?.title}
        onPress={onTitlePress}
        disabled={block?.title === "Don't Miss It"}
      />
      {carouselData?.length > 0 && (
        <Carousel
          width={width}
          height={vs(100)}
          data={carouselData}
          loop
          autoPlay
          autoPlayInterval={3500}
          scrollAnimationDuration={800}
          renderItem={({ item }: { item: any }) => (
            <TouchableOpacity
              activeOpacity={0.6}
              style={styles.carouselCard}
              onPress={() => navigation.push(Routes.DetailsPage, { slug: item.slug })}
            >
              <ImageComponent
                source={{ uri: imageUriSelector(item?.image) }}
                style={styles.carouselImage}
                resizeMode="cover"
              />
              <Text style={styles.titleText}>{item?.title}</Text>
            </TouchableOpacity>
          )}
          style={styles.carouselContainer}
        />
      )}
      <View>
        {data?.map((item) => (
          <TouchableOpacity
            style={{ marginBottom: vs(10) }}
            activeOpacity={0.6}
            onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
          >
            {block?.newsTitlePosition === 'below' ? (
              <>
                <ImageComponent
                  source={{ uri: imageUriSelector(item?.image) }}
                  style={{ ...styles.carouselImgWrapper, marginBottom: vs(5) }}
                />
                <Text
                  style={{ ...styles.invertedTitle, color: colors.text, paddingHorizontal: vs(5) }}
                  numberOfLines={3}
                >
                  {item?.title}
                </Text>
              </>
            ) : (
              <ImageComponent
                isBackground={true}
                source={{ uri: imageUriSelector(item?.image) }}
                style={styles.carouselImgWrapper}
              >
                <LinearGradient
                  colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.7)']}
                  style={styles.gradientWrapper}
                >
                  <View style={{ padding: vs(10) }}>
                    <Text style={styles.invertedTitle} numberOfLines={3}>
                      {item?.title}
                    </Text>
                  </View>
                </LinearGradient>
              </ImageComponent>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
