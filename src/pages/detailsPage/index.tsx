import { View } from 'react-native';
import DetailsSkeleton from '@src/components/loaders/detailsSkeleton';
import DFooter from '@src/components/dFooter';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '@src/components/header/header';
import { useStyles } from './useStyles';
import { useDetailsPage } from './useDetailsPage';
import { ArticleHeader } from './components/ArticleHeader';
import { ArticleMedia } from './components/ArticleMedia';
import { ArticleAuthor } from './components/ArticleAuthor';
import { ArticleContent } from './components/ArticleContent';
import { ArticleFooter } from './components/ArticleFooter';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { imageDimensionSelector } from '@src/utils/imageUriSelector';
import { extractVideoId } from '@src/utils';

export default function DetailsPage(props: any) {
  const {
    navigation,
    article,
    likeCount,
    isLiked,
    isBookmarked,
    loading,
    quotes,
    articleText,
    showThumbnail,
    setShowThumbnail,
    buffer,
    setBuffer,
    isDarkMode,
    selectedLanguage,
    handleLike,
    handleBookmark,
    titleText,
    shareToWhatsApp,
    shareToFacebook,
    shareToTwitter,
    handleShare,
    extractSrcFromIframe,
    generateSpotifyEmbedHtml,
    width,
    customControlStyles,
  } = useDetailsPage(props);

  const styles = useStyles();

  const { image, contentV2, publishedAt, tagIds, byline, isVideo, video } = article || [];

  const linkCategory = props?.route.params?.linkCategory;
  const isPodcast = props?.route?.params?.isPodcast;
  const fromArticles = props?.route.params?.fromArticles;
  const isInterview = props?.route?.params?.interview;

  const aspectRatio =
    (imageDimensionSelector(article?.image)?.width ?? 100) /
    (imageDimensionSelector(article?.image)?.height ?? 100);
  const calculatedHeight = width / aspectRatio;
  return (
    <SafeAreaView style={styles.mainContainer}>
      <KeyboardAwareScrollView style={styles.mainContainer}>
        <Header back actions />
        {loading ? (
          <DetailsSkeleton />
        ) : (
          <View style={[styles.container, { backgroundColor: isDarkMode ? '#2F2F2F' : '#fff' }]}>
            <ArticleHeader
              article={article}
              quotes={quotes}
              navigation={navigation}
              titleText={titleText}
              fromArticles={fromArticles}
              isPodcast={isPodcast}
              interview={isInterview}
            />

            <ArticleMedia
              article={article}
              quotes={quotes}
              image={image}
              isVideo={isVideo}
              video={video}
              showThumbnail={showThumbnail}
              setShowThumbnail={setShowThumbnail}
              buffer={buffer}
              setBuffer={setBuffer}
              isDarkMode={isDarkMode}
              linkCategory={linkCategory}
              isPodcast={isPodcast}
              width={width}
              calculatedHeight={calculatedHeight}
              customControlStyles={customControlStyles}
              extractVideoId={extractVideoId}
              generateSpotifyEmbedHtml={generateSpotifyEmbedHtml}
              extractSrcFromIframe={extractSrcFromIframe}
            />

            <ArticleAuthor
              article={article}
              quotes={quotes}
              byline={byline}
              publishedAt={publishedAt}
              video={video}
              navigation={navigation}
              selectedLanguage={selectedLanguage}
              isInterview={isInterview}
            />

            <ArticleContent
              article={article}
              quotes={quotes}
              contentV2={contentV2}
              isDarkMode={isDarkMode}
              articleText={articleText}
            />

            <ArticleFooter
              article={article}
              quotes={quotes}
              isDarkMode={isDarkMode}
              isBookmarked={isBookmarked}
              isLiked={isLiked}
              likeCount={likeCount}
              tagIds={tagIds}
              navigation={navigation}
              handleBookmark={handleBookmark}
              handleLike={handleLike}
              shareToFacebook={shareToFacebook}
              shareToTwitter={shareToTwitter}
              shareToWhatsApp={shareToWhatsApp}
              handleShare={handleShare}
              isPodcast={isPodcast}
              linkCategory={linkCategory}
              isInterview={isInterview}
            />
          </View>
        )}
        <DFooter />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
}
