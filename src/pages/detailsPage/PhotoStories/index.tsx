import { ScrollView, Text, View } from 'react-native';
import ImageView from 'react-native-image-viewing';
import { SafeAreaView } from 'react-native-safe-area-context';
import moment from 'moment';
import { useNavigation, useTheme } from '@react-navigation/native';
import Header from '@src/components/header/header';
import { CustomShare } from '@src/components/CustomShare';
import { Routes } from '@src/route';
import { FONT_FAMILY } from '@src/constants';
import { CustomTheme } from '@src/utils/theme';
import { NavigationProp } from '@src/types/common';
import CategoryBlock from '@src/components/categoryBlock/CategoryBlock';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { PhotoStoryItem, PhotoStoryHeader, PhotoStoryFooter } from '@src/components';
import { usePhotoStories } from './usePhotoStories';
import { useStyles } from './useStyles';
import { useTranslation } from 'react-i18next';

const PhotoStoriesPage = (props: any) => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const { colors } = useTheme() as CustomTheme;
  const styles = useStyles();
  const {
    stories,
    isVisible,
    currentIndex,
    showHeader,
    imageList,
    openImageViewer,
    shareToWhatsApp,
    shareToFacebook,
    shareToTwitter,
    shareToLinkedIn,
    handleCloseViewer,
    handleMorePhotos,
    handleToggleHeader,
    handlePhotographerPress,
  } = usePhotoStories({
    slug: props?.route?.params?.slug,
    linkPhotoStories: props?.route?.params?.linkPhotoStories,
  });

  const renderHeader = () => (
    <PhotoStoryHeader
      title={stories?.title}
      showHeader={showHeader}
      onClose={handleCloseViewer}
      onMorePhotos={handleMorePhotos}
      onToggleHeader={handleToggleHeader}
    />
  );

  const footerView = (imageIndex: number) => (
    <PhotoStoryFooter
      caption={stories?.mediaItems[imageIndex]?.caption}
      showPhotographerInfo={
        stories?.mediaItems[imageIndex]?.showPhotographerInfo &&
        !!stories?.mediaItems[imageIndex]?.photographer
      }
      photographerName={stories?.mediaItems[imageIndex]?.photographer?.fullName}
      onPhotographerPress={() =>
        handlePhotographerPress(stories?.mediaItems[imageIndex]?.photographer?._id)
      }
      onShareFacebook={() => shareToFacebook(stories?.title)}
      onShareTwitter={() => shareToTwitter(stories?.title)}
      onShareWhatsApp={() => shareToWhatsApp(stories?.title)}
      onShareLinkedIn={() => shareToLinkedIn()}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header back />
      <Scroll style={styles.container}>
        <View style={styles.categoryContainer}>
          <CategoryBlock
            leftText={t('PHOTO_STORIES')}
            rightText={t('NEWS_IN_PICS')}
            leftTextStyle={{ fontFamily: FONT_FAMILY.INTER_MEDIUM, color: colors.category }}
            rightTextStyle={{ color: colors.subCategory, fontFamily: FONT_FAMILY.INTER_MEDIUM }}
            seperatorStyle={{ ...styles.vLine, backgroundColor: colors.subCategory }}
            onPressLeft={() => navigation.navigate(Routes.Gallery)}
          />
        </View>
        <View style={styles.headerContainer}>
          <Text style={{ ...styles.mainTitle, color: colors.text }}>{stories?.title}</Text>
          <CustomShare
            slug={props.route.params.slug}
            title={stories?.title}
            path={`photo-stories/news-in-pics/${props.route.params.slug}`}
            shareText={false}
            color={colors.category}
          />
        </View>
        <Text style={{ ...styles.publishedText, color: colors.subCategory }}>
          {t('PUBLISHED_ON')}
          {moment(stories?.createdAt).format('MMM DD, YYYY, hh:mm A')}
        </Text>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {stories?.mediaItems?.map((item, index) => (
            <PhotoStoryItem
              key={index}
              item={item}
              index={index}
              totalCount={stories?.mediaItems?.length}
              onPress={() => openImageViewer(index)}
              onPhotographerPress={(id) => navigation.navigate(Routes.Photographers, { id })}
              t={t}
            />
          ))}
        </ScrollView>
        <ImageView
          images={imageList}
          imageIndex={currentIndex}
          visible={isVisible}
          onRequestClose={handleCloseViewer}
          swipeToCloseEnabled={true}
          doubleTapToZoomEnabled={true}
          presentationStyle="fullScreen"
          animationType="slide"
          FooterComponent={({ imageIndex }) => footerView(imageIndex)}
          HeaderComponent={() => renderHeader()}
        />
      </Scroll>
    </SafeAreaView>
  );
};
export default PhotoStoriesPage;
