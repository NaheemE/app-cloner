import { useState, useEffect } from 'react';
import { BackHandler, Platform, Linking, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  fetchNewsActivityStatus,
  fetchSingleDetailNews,
  postNewsBookmark,
  postNewsLike,
  fetchRelatedNews,
} from '@src/services/newsService';
import { fetchSingleDetailInterview } from '@src/services/interviewsService';
import { fetchSingleDetailQuote } from '@src/services/quotesService';
import { fetchPodcastBySlug } from '@src/services/podcastService';
import { getToken } from '@src/utils/helpers';
import Config from 'react-native-config';
import Share from 'react-native-share';
import { resetToHome } from '@src/navigation/main';
import { cleanText } from '@src/utils';
import { useAppSelector, useAppDispatch } from '@src/slice/store';
import { setActiveArticle, clearActiveArticle } from '@src/slice';
import { ActivityStatus, NavigationProp, Podcast } from '@src/types/common';
import { ArticleType } from '@src/types/article';
import { InterviewType } from '@src/types/interviews';
import { QuoteDetailType } from '@src/types/quotes';
import { loginAlert } from '@src/utils/loginAlert';

const { width } = Dimensions.get('window');

const customControlStyles = {
  hidePosition: false,
  hideNext: true,
  hidePrevious: true,
  hideNotificationBarOnFullScreenMode: false,
};

export const useDetailsPage = (props: any) => {
  const navigation = useNavigation<NavigationProp>();
  const [article, setArticle] = useState<ArticleType | InterviewType | Podcast>(
    {} as ArticleType | InterviewType,
  );
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activityStatus, setActivityStatus] = useState<ActivityStatus>({} as ActivityStatus);
  const [loading, setLoading] = useState(true);
  const [relatedArticles, setRelatedArticles] = useState<ArticleType[]>([]);
  const [quotes, setQuotes] = useState<QuoteDetailType | null>(null);
  const [articleText, setArticleText] = useState('');
  const [showThumbnail, setShowThumbnail] = useState(true);
  const [buffer, setBuffer] = useState<any>();
  const { linkCategory, linkSubcategory, linkSlug } = props?.route.params || {};
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetchData = async () => {
    try {
      const response =
        props?.route?.params?.interview || linkCategory === 'news'
          ? await fetchSingleDetailInterview({
              slug: props?.route?.params?.slug ? props?.route?.params?.slug : linkSlug,
            })
          : linkCategory === 'podcasts'
          ? await fetchPodcastBySlug({ slug: linkSlug })
          : props?.route?.params?.isPodcast
          ? props?.route?.params?.podCastData
          : await fetchSingleDetailNews({
              slug: props?.route?.params?.slug
                ? props?.route?.params?.slug
                : props?.slug
                ? props?.slug
                : linkSlug,
            });
      setArticle(response);

      setLoading(false);
    } catch (err) {
      console.log('details page fetchdata error', err);
    }
  };

  const relatedNews = async () => {
    const response = await fetchRelatedNews({
      slug: props?.route?.params?.slug,
      limit: 8,
    });
    setRelatedArticles(response);
  };

  const getQuotes = async () => {
    if (props?.route?.params?.fromArticles) {
      const response = await fetchSingleDetailQuote({
        slug: props?.route?.params?.slug ? props?.route?.params?.slug : linkSlug,
      });
      setLoading(false);
      setQuotes(response);
      setArticleText(response?.article?.[0]?.children?.[0]?.text || '');
    }
  };

  const handleLike = async () => {
    const user = await getToken();
    if (user) {
      try {
        const newLikeState = !isLiked;
        await postNewsLike({
          isLiked: newLikeState,
          newsId: props?.route?.params?.fromArticles ? quotes?.id : article?.id,
          type: props?.route?.params?.interview
            ? 'interviews'
            : props?.route?.params?.fromArticles
            ? 'quotes'
            : 'news',
        });
        setIsLiked(newLikeState);
        setLikeCount((prev) => (newLikeState ? prev + 1 : prev - 1));
      } catch (err) {
        console.log('lllllllllllllllllll', err);
      }
    } else {
      loginAlert();
    }
  };

  const handleBookmark = async () => {
    const user = await getToken();
    if (user) {
      try {
        const newBookmarkState = !isBookmarked;
        await postNewsBookmark({
          newsId: props?.route?.params?.fromArticles ? quotes?.id : article?.id,
          type: props?.route?.params?.interview
            ? 'interviews'
            : props?.route?.params?.fromArticles
            ? 'quotes'
            : 'news',
          isBookmarked: newBookmarkState,
        });
        setIsBookmarked(newBookmarkState);
      } catch (err) {
        console.log(err);
      }
    } else {
      loginAlert();
    }
  };

  const titleText = (title: string) => {
    if (Platform.OS === 'android') {
      return cleanText(title);
    } else {
      const editedText = props?.route?.params?.fromArticles
        ? cleanText(quotes?.title)
        : cleanText(title?.trim());
      return editedText;
    }
  };

  const detailsSlug = props?.route?.params?.slug;
  const resSlug = quotes
    ? 'articles-periodicals'
    : (article as InterviewType)?.interviewee
    ? 'interviews'
    : (article as Podcast)?.spotifyEmbedUrl
    ? 'podcasts'
    : `${(article as ArticleType)?.categoryId?.slug}/${
        (article as ArticleType)?.subCategoryId?.slug
      }`;

  const shareToWhatsApp = (title: string) => {
    const wmessage = `${title}\n${Config.PUBLIC_CLIENT_URL}${selectedLanguage}-IN/${resSlug}/${detailsSlug}`;
    const whatsappAppUrl = `whatsapp://send?text=${wmessage}`;
    const whatsappWebUrl = `https://api.whatsapp.com/send?text=${wmessage}`;

    Linking.openURL(whatsappAppUrl).catch((err) => {
      console.error('WhatsApp not installed, redirecting to WhatsApp Web...', err);
      Linking.openURL(whatsappWebUrl).catch((webErr) => {
        console.error('Failed to open WhatsApp Web', webErr);
      });
    });
  };

  const shareToFacebook = (title: string) => {
    const url = `${Config.PUBLIC_CLIENT_URL}${selectedLanguage}-IN/${resSlug}/${detailsSlug}`;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url,
    )}&quote=${encodeURIComponent(title)}`;
    Linking.openURL(facebookShareUrl).catch((err) => {
      console.error('An error occurred while sharing to Facebook:', err);
    });
  };

  const shareToTwitter = (title: string) => {
    const twitterUrl = `twitter://post?message=${encodeURIComponent(
      title,
    )}&url=${encodeURIComponent(
      `${Config.PUBLIC_CLIENT_URL}${selectedLanguage}-IN/${resSlug}/${detailsSlug}`,
    )}`;
    Linking.openURL(twitterUrl).catch((err) => {
      console.error('An error occurred', err);
      const webTwitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        title,
      )}&url=${encodeURIComponent(`${Config.PUBLIC_CLIENT_URL}/${resSlug}/${detailsSlug}`)}`;
      Linking.openURL(webTwitterUrl).catch((webErr) => {
        console.error('Failed to open Twitter in browser', webErr);
      });
    });
  };

  const handleShare = (title: string) => {
    const options = {
      message: title,
      url: `${Config.PUBLIC_CLIENT_URL}${selectedLanguage}-IN/${resSlug}/${detailsSlug}`,
    };

    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  };

  useEffect(() => {
    fetchData();
    relatedNews();
    getQuotes();

    if (linkCategory || linkSubcategory || linkSlug) {
      const backAction = () => {
        resetToHome();
        return true;
      };
      const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
      return () => backHandler.remove();
    }
  }, []);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setActiveArticle(article));
  }, [article, quotes, props?.route?.params?.fromArticles, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearActiveArticle());
    };
  }, [dispatch]);

  useEffect(() => {
    const fetchActivityStatus = async () => {
      try {
        if (article?.id || quotes?.id) {
          const response = await fetchNewsActivityStatus({
            newsId: article?.id ? article?.id : quotes?.id,
            contentType: props?.route?.params?.fromArticles
              ? 'quotes'
              : props?.route?.params?.interview
              ? 'interviews'
              : 'news',
          });
          setActivityStatus(response);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchActivityStatus();
  }, [article?.id, quotes?.id]);

  useEffect(() => {
    if (activityStatus) {
      setIsLiked(activityStatus?.isLiked);
      setLikeCount(activityStatus?.likesCount);
      setIsBookmarked(activityStatus?.isBookmarked);
    }
  }, [activityStatus]);

  const extractSrcFromIframe = (iframeHtml: string) => {
    const regex = /src="([^"]*)"/;
    const match = iframeHtml?.match(regex);
    return match ? match[1] : '';
  };

  const generateSpotifyEmbedHtml = (src: string) => `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
      </head>
      <body style="margin: 0; padding: 0;">
        <iframe
          src="${src}"
          style="border: none; width: 100%; height: 100%;"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        ></iframe>
      </body>
    </html>
  `;

  return {
    navigation,
    article,
    likeCount,
    isLiked,
    isBookmarked,
    loading,
    relatedArticles,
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
  };
};
