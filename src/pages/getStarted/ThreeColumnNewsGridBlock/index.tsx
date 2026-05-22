import { View, Text, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ThreeColumnNewsGridBlockType } from '@src/types/page';
import { Routes } from '@src/route';
import { vs } from '@src/utils/scale';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { CategoryTimeContainer, HorizontalLine, ImageComponent } from '@src/components';
import NewsTitle from '@src/components/newsTitle';
import TitleTag from '@src/components/titleTag';
import { CardBottomContainer } from '@src/components/CardBottomContainer';
import { useStyles } from './useStyles';
import { useThreeColumnNewsGridBlock } from './useThreeColumnNewsGridBlock';
import Carousel, { Pagination } from 'react-native-reanimated-carousel';
import { PanGesture } from 'react-native-gesture-handler';
import { useSharedValue } from 'react-native-reanimated';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

export default function ThreeColumnNewsGridBlock({
  block,
  pageSlug,
}: {
  block: ThreeColumnNewsGridBlockType;
  pageSlug: string;
}) {
  const { t } = useTranslation();
  const styles = useStyles();
  const { width: WIDTH } = useWindowDimensions();
  const progress = useSharedValue<number>(0);
  const { colors } = useTheme() as CustomTheme;

  const {
    navigation,
    selectedLanguage,
    loading,
    leftNews,
    centerNews,
    rightNews,
    leftSubCategories,
    rightSubCategories,
    leftSubCategoryId,
    rightSubCategoryId,
    handleLeftSubCategoryClick,
    handleRightSubCategoryClick,
  } = useThreeColumnNewsGridBlock({ block, pageSlug });

  if (loading) {
    return null;
  }

  const hasLeft = leftNews?.length > 0 || leftSubCategories?.length > 0;
  const hasCenter = centerNews?.length > 0;
  const hasRight = rightNews?.length > 0 || rightSubCategories?.length > 0;

  if (!hasLeft && !hasCenter && !hasRight) {
    return null;
  }

  const RenderItem = ({ item, index }: any) => {
    return (
      <Pressable
        key={index}
        onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item?.slug })}
        style={styles.itemContainer}
      >
        <ImageComponent source={{ uri: imageUriSelector(item?.image) }} style={styles.imageStyle} />
        <CategoryTimeContainer categoryId={item.categoryId} subCategoryId={item.subCategoryId} />
        <Text style={styles.titleText} numberOfLines={2}>
          {item?.title}
        </Text>
        <Text style={styles.readTimeText}>
          {item?.readTime ? `${item?.readTime} ${t('MIN_READ')}` : ''}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {hasCenter && (
        <View style={{ marginBottom: vs(12) }}>
          {block?.centerColumn?.title ? (
            <NewsTitle title={block.centerColumn.title} disabled={true} />
          ) : null}
          <Carousel
            data={centerNews}
            renderItem={({ item, index }) => <RenderItem item={item} />}
            width={WIDTH - vs(20)}
            autoPlay
            autoPlayInterval={4000}
            height={vs(350)}
            onConfigurePanGesture={(panGesture: PanGesture) => {
              panGesture.activeOffsetX([-10, 10]);
            }}
            onProgressChange={(offsetProgress, absoluteProgress) => {
              progress.value = absoluteProgress;
            }}
          />
          <Pagination.Basic
            progress={progress}
            data={centerNews}
            dotStyle={{ backgroundColor: colors.border, borderRadius: vs(20) }}
            containerStyle={{ columnGap: vs(10) }}
            activeDotStyle={{ backgroundColor: colors.primaryBlue }}
            size={vs(12)}
          />
        </View>
      )}

      {hasLeft && (
        <View style={{ marginBottom: vs(16) }}>
          <View style={styles.sectionHeader}>
            <NewsTitle
              title={block?.leftColumn?.title || t('LATEST_NEWS')}
              onPress={() => {
                const cat = block?.leftColumn?.category;
                if (cat && typeof cat !== 'string') {
                  navigation.navigate(Routes.Category, {
                    slug: cat.slug,
                    title: cat.name?.[selectedLanguage],
                  });
                }
              }}
              disabled={!block?.leftColumn?.category}
            />
          </View>

          {/* Subcategories selector tabs */}
          {leftSubCategories.length > 0 && (
            <View style={styles.subCategoriesContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.subCategoriesScroll}
              >
                {leftSubCategories.map((sub) => {
                  const subId = sub.id || sub._id;
                  const isSelected = leftSubCategoryId === subId;
                  return (
                    <Pressable
                      key={subId}
                      style={isSelected ? styles.selectedCategoriesBtn : styles.categoriesBtn}
                      onPress={() => handleLeftSubCategoryClick(subId)}
                    >
                      <Text
                        style={
                          isSelected ? styles.selectedSubCategoriesText : styles.subCategoriesText
                        }
                      >
                        {sub.name?.[selectedLanguage] || sub.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}

          {/* Left Column News List */}
          {leftNews.length > 0 ? (
            leftNews.map((item, index) => {
              const categoryName = item?.categoryId?.name?.[selectedLanguage] || '';
              const langLabel = item?.language === 'english' ? 'English' : t('TELUGU');
              return (
                <>
                  <View key={item?.id || index} style={styles.leftColumnItem}>
                    <View style={styles.leftTextContainer}>
                      <View>
                        <View style={styles.leftMetaRow}>
                          <Text style={styles.leftLanguageLabel}>{langLabel}</Text>
                          <Text style={styles.carouselSeparator}>|</Text>
                          {categoryName ? (
                            <Text style={styles.leftCategoryLabel}>{categoryName}</Text>
                          ) : null}
                        </View>
                        <Pressable
                          onPress={() =>
                            navigation.navigate(Routes.DetailsPage, { slug: item.slug })
                          }
                        >
                          <Text style={styles.leftTitle} numberOfLines={2}>
                            {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                            {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                            {item?.title}
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                    <Pressable
                      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
                    >
                      <ImageComponent
                        source={{ uri: imageUriSelector(item?.image) }}
                        style={styles.leftImage}
                        resizeMode="cover"
                      />
                    </Pressable>
                  </View>
                  <CardBottomContainer readTime={Number(item?.readTime)} article={item} />
                  {leftNews.length > index + 1 && <View style={styles.vLine} />}
                </>
              );
            })
          ) : (
            <Text style={styles.noArticlesText}>{t('NO_ARTICLES_FOUND')}</Text>
          )}
        </View>
      )}

      {/* 3. Right Column (Horizontal Card List items) */}
      {hasRight && (
        <View style={{ marginBottom: vs(16) }}>
          <View style={styles.sectionHeader}>
            <NewsTitle
              title={block?.rightColumn?.title || t('TRENDING_NEWS')}
              onPress={() => {
                const cat = block?.rightColumn?.category;
                if (cat && typeof cat !== 'string') {
                  navigation.navigate(Routes.Category, {
                    slug: cat.slug,
                    title: cat.name?.[selectedLanguage],
                  });
                }
              }}
              disabled={!block?.rightColumn?.category}
            />
          </View>

          {/* Subcategories selector tabs */}
          {rightSubCategories.length > 0 && (
            <View style={styles.subCategoriesContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.subCategoriesScroll}
              >
                {rightSubCategories.map((sub) => {
                  const subId = sub.id || sub._id;
                  const isSelected = rightSubCategoryId === subId;
                  return (
                    <Pressable
                      key={subId}
                      style={isSelected ? styles.selectedCategoriesBtn : styles.categoriesBtn}
                      onPress={() => handleRightSubCategoryClick(subId)}
                    >
                      <Text
                        style={
                          isSelected ? styles.selectedSubCategoriesText : styles.subCategoriesText
                        }
                      >
                        {sub.name?.[selectedLanguage] || sub.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          )}

          {/* Right Column News List */}
          {rightNews.length > 0 ? (
            rightNews.map((item, index) => {
              return (
                <View key={item?.id || index} style={styles.rightColumnItem}>
                  <Pressable
                    onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
                  >
                    <ImageComponent
                      source={{ uri: imageUriSelector(item?.image) }}
                      style={styles.rightImage}
                      resizeMode="cover"
                    />
                  </Pressable>
                  <View style={styles.rightTextContainer}>
                    <Pressable
                      onPress={() => navigation.navigate(Routes.DetailsPage, { slug: item.slug })}
                    >
                      <Text style={styles.rightTitle} numberOfLines={2}>
                        {item?.isLiveNews && <TitleTag content={t('LIVE_NEWS')} />}
                        {item?.isInPrint && <TitleTag content={t('PRINT_EDITION')} />}
                        {item?.title}
                      </Text>
                    </Pressable>
                    <View style={styles.rightMetaRow}>
                      <CardBottomContainer
                        date={item?.publishedAt}
                        article={item}
                        hideShare={true}
                      />
                    </View>
                  </View>
                </View>
              );
            })
          ) : (
            <Text style={styles.noArticlesText}>{t('NO_ARTICLES_FOUND')}</Text>
          )}
        </View>
      )}
    </View>
  );
}
