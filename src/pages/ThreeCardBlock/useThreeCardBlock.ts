import { useNavigation } from '@react-navigation/native';
import { ThreeCardBlockType } from '@src/types/page';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import { inAppBrowser } from '@src/utils/inAppBrowser';

export const useThreeCardBlock = ({ block }: { block: ThreeCardBlockType }) => {
  const navigation = useNavigation<NavigationProp>();

  const centerImage = block?.logoCard?.logoImage;
  const storyImage = block?.photoStoryCard;

  const openPhotoStories = async () => {
    if (storyImage?.url.includes('photo-stories/news-in-pics')) {
      const slug = storyImage?.url.split('/');
      navigation.navigate(Routes.PhotoStoriesPage, { slug: slug[slug?.length - 1] });
    } else {
      try {
        await inAppBrowser(storyImage?.url);
      } catch (error) {
        console.log(' in  app error ', error);
      }
    }
  };

  return {
    centerImage,
    storyImage,
    openPhotoStories,
  };
};
