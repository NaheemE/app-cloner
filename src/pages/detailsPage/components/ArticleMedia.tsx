import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import ImageComponent from '@src/components/Image';
import { s } from '@src/utils/scale';
import Config from 'react-native-config';
import WebView from 'react-native-webview';
import Video from 'react-native-video';
import YoutubeIframe from 'react-native-youtube-iframe';
import { cleanText, CustomTheme } from '@src/utils';
import { useStyles } from '../useStyles';
import { imageUriSelector } from '@src/utils/imageUriSelector';
import { useTheme } from '@react-navigation/native';

const placeholder = require('@src/assets/imgs/placeholderText.jpg');

interface ArticleMediaProps {
  article: any;
  quotes: any;
  image: any;
  isVideo: boolean;
  video: any;
  showThumbnail: boolean;
  setShowThumbnail: (value: boolean) => void;
  buffer: boolean;
  setBuffer: (value: boolean) => void;
  isDarkMode: boolean;
  linkCategory?: string;
  isPodcast?: boolean;
  width: number;
  calculatedHeight: number;
  customControlStyles: any;
  extractVideoId: (url: string) => string;
  generateSpotifyEmbedHtml: (src: string) => string;
  extractSrcFromIframe: (iframe: string) => string;
}

export const ArticleMedia = ({
  article,
  quotes,
  image,
  isVideo,
  video,
  showThumbnail,
  setShowThumbnail,
  buffer,
  setBuffer,
  isDarkMode,
  linkCategory,
  isPodcast,
  width,
  calculatedHeight,
  customControlStyles,
  extractVideoId,
  generateSpotifyEmbedHtml,
  extractSrcFromIframe,
}: ArticleMediaProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;
  const spotifyEmbedUrlSrc = extractSrcFromIframe(article?.spotifyEmbedUrl || '');

  return (
    <>
      {isPodcast || linkCategory === 'podcasts' ? (
        <View style={styles.spotifyWebViewHeight}>
          <WebView
            source={{ html: generateSpotifyEmbedHtml(spotifyEmbedUrlSrc) }}
            style={styles.webViewContainer}
            scrollEnabled={false}
          />
        </View>
      ) : null}

      {isVideo ? (
        article?.video ? (
          showThumbnail ? (
            <View style={styles.mainContainer}>
              <ImageComponent
                source={{ uri: imageUriSelector(image) }}
                style={styles.featuredImage}
              />
              <View
                style={{ ...StyleSheet.absoluteFill, backgroundColor: `${colors.primary}40` }}
              />
              <AntDesign
                name="play"
                size={s(40)}
                color={colors.background}
                style={styles.playIcon}
                onPress={() => setShowThumbnail(false)}
              />
            </View>
          ) : (
            <View>
              <Video
                source={{
                  uri: `${Config.PUBLIC_IMG_STORE_URL}/${video?.url?.replace('/media/', '')}`,
                }}
                style={styles.videoContainer}
                controls={true}
                controlsStyles={customControlStyles}
                resizeMode="contain"
                bufferConfig={{
                  minBufferMs: 3000,
                  maxBufferMs: 5000,
                  bufferForPlaybackMs: 1500,
                  bufferForPlaybackAfterRebufferMs: 2000,
                }}
                onBuffer={(e) => {
                  console.log('e', e);
                  setBuffer(e.isBuffering);
                }}
                onError={(e) => {
                  console.info('video error: ', e);
                }}
                useTextureView={false}
                playInBackground={false}
                disableFocus={false}
              />
              {buffer && <ActivityIndicator size="small" color="white" style={styles.playIcon} />}
            </View>
          )
        ) : article?.videoSource === 'youtube' ? (
          <YoutubeIframe
            videoId={extractVideoId(article?.youtubeEmbed ?? '')}
            height={s(200)}
            play={false}
          />
        ) : (
          image?.filename && (
            <ImageComponent
              source={{ uri: imageUriSelector(image) }}
              style={{ ...styles.featuredImage, height: calculatedHeight }}
            />
          )
        )
      ) : image?.filename ? (
        <ImageComponent
          source={{ uri: imageUriSelector(image) }}
          style={{ ...styles.featuredImage, height: calculatedHeight }}
          resizeMode="stretch"
        />
      ) : !quotes?.image?.filename && !isPodcast && linkCategory !== 'podcasts' ? (
        <Image source={placeholder} style={styles.featuredImage} />
      ) : null}

      {(article?.imageCaption ?? article?.image?.caption) && (
        <Text style={[styles.captionText, { color: isDarkMode ? '#fff' : '#858585' }]}>
          {article?.imageCaption ?? cleanText(article?.image?.caption ?? '')}
        </Text>
      )}
      {quotes?.image?.filename && (
        <Image
          source={{
            uri: `${Config.PUBLIC_IMG_STORE_URL}/${quotes?.image?.filename.replace('/media/', '')}`,
          }}
          style={styles.featuredImage}
        />
      )}
      {(quotes?.imageCaption ?? quotes?.image?.caption) && (
        <Text style={[styles.captionText, { color: isDarkMode ? '#fff' : '#000' }]}>
          {quotes?.imageCaption ?? quotes?.image?.caption}
        </Text>
      )}
    </>
  );
};
