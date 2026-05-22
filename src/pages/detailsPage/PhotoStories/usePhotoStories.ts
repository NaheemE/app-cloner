import { useState, useEffect } from 'react';
import { Linking } from 'react-native';
import Config from 'react-native-config';
import { useNavigation } from '@react-navigation/native';
import { fetchSinglePhotoStory } from '@src/services/photoStoriesService';
import { PhotoStoryType } from '@src/types/photoStory';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';

interface UsePhotoStoriesProps {
  slug?: string;
  linkPhotoStories?: string;
}

export const usePhotoStories = ({ slug, linkPhotoStories }: UsePhotoStoriesProps) => {
  const [stories, setStories] = useState<PhotoStoryType>({} as PhotoStoryType);
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHeader, setShowHeader] = useState(true);
  const navigation = useNavigation<NavigationProp>();

  const fetch = async () => {
    const photoStories = await fetchSinglePhotoStory({
      slug: slug ? slug : linkPhotoStories,
    });
    setStories(photoStories);
  };

  useEffect(() => {
    fetch();
  }, []);

  const openImageViewer = (index: number) => {
    setCurrentIndex(index);
    setIsVisible(true);
  };

  const imageList = stories?.mediaItems?.map((item, index) => ({
    uri: `${Config.PUBLIC_IMG_STORE_URL}/${item?.media?.filename}`,
    key: index.toString(),
  }));

  const shareToWhatsApp = async (title: string) => {
    const message = `${title}\n${Config.PUBLIC_CLIENT_URL}/photo-stories/news-in-pics/${stories?.slug}`;
    const encodedMessage = encodeURIComponent(message);

    const appUrl = `whatsapp://send?text=${encodedMessage}`;
    const webUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`;

    try {
      const supported = await Linking.canOpenURL(appUrl);

      if (supported) {
        await Linking.openURL(appUrl);
      } else {
        console.log('WhatsApp not installed, opening web...');
        await Linking.openURL(webUrl);
      }
    } catch (err) {
      console.error('Error opening WhatsApp:', err);
      await Linking.openURL(webUrl);
    }
  };

  const shareToFacebook = (title: string) => {
    const url = `${Config.PUBLIC_CLIENT_URL}/photo-stories/news-in-pics/${stories?.slug}`;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url,
    )}&quote=${encodeURIComponent(title)}`;
    console.log('fb share url', facebookShareUrl);

    Linking.openURL(facebookShareUrl).catch((err) => {
      console.error('An error occurred while sharing to Facebook:', err);
    });
  };

  const shareToTwitter = async (title: string) => {
    const message = `${title} ${Config.PUBLIC_CLIENT_URL}/photo-stories/news-in-pics/${stories?.slug}`;

    const encodedMessage = encodeURIComponent(message);

    const appUrl = `twitter://post?message=${encodedMessage}`;
    const webUrl = `https://twitter.com/intent/tweet?text=${encodedMessage}`;

    try {
      const supported = await Linking.canOpenURL(appUrl);

      if (supported) {
        await Linking.openURL(appUrl);
      } else {
        await Linking.openURL(webUrl);
      }
    } catch (err) {
      console.error('Error opening Twitter:', err);
      await Linking.openURL(webUrl);
    }
  };

  const shareToLinkedIn = () => {
    const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      `${Config.PUBLIC_CLIENT_URL}/photo-stories/news-in-pics/${stories?.slug}`,
    )}`;
    console.log('linkedInShareUrl share url', linkedInShareUrl);
    Linking.openURL(linkedInShareUrl).catch((err) => {
      console.error('Failed to open LinkedIn', err);
    });
  };

  const handleCloseViewer = () => setIsVisible(false);

  const handleMorePhotos = () => {
    setIsVisible(false);
    navigation.navigate(Routes.Gallery);
  };

  const handleToggleHeader = () => setShowHeader((prev) => !prev);

  const handlePhotographerPress = (id: string) => {
    setIsVisible(false);
    navigation.navigate(Routes.Photographers, { id });
  };

  return {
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
  };
};
