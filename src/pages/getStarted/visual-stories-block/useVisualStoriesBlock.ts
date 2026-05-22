import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchSingleVisualStory, fetchVisualStories } from '@src/services/visualStoriesService';
import Config from 'react-native-config';
import { NavigationProp } from '@src/types/common';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';

type Story = {
  story_id: string;
  story_image: string;
  swipeTextCaption: string;
  swipeTextTitle: string | null;
  creationDate: Date;
  onPress?: () => void;
};

type FormattedStory = {
  user_id: number;
  user_image: string;
  user_name: string;
  stories: Story[];
};

export const useVisualStoriesBlock = ({ route }: any) => {
  const [data, setData] = useState<FormattedStory[]>([]);
  const [position, setPosition] = useState<number | undefined>();
  const navigation = useNavigation<NavigationProp>();

  const { linkVisual } = route?.params || {};
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchVisualStories({ limit: 7, lang: selectedLanguage });

    const slugs = articles?.map((story) => story?.slug);
    if (linkVisual) {
      setPosition(slugs.indexOf(linkVisual));
    }

    const detailedStory = await Promise.all(
      slugs.map((slug) => fetchSingleVisualStory({ slug: slug })),
    );

    const formattedData = detailedStory.map((article, index) => ({
      user_id: index + 1,
      // user_image: `${Config.PUBLIC_IMG_STORE_URL}/${article?.thumbnail?.url?.replace(
      //   '/media/',
      //   '',
      // )}`,
      user_image: article?.thumbnail?.url,
      user_name: article.title || 'Unknown User',
      stories: article.mediaItems?.length
        ? article.mediaItems.map((media, storyIndex) => ({
            story_id: article?.slug,
            // story_image: `${Config.PUBLIC_IMG_STORE_URL}/${media?.media?.url?.replace(
            //   '/media/',
            //   '',
            // )}`,
            story_image: media?.media?.url,
            swipeTextCaption: media?.caption || 'Swipe for more',
            swipeTextTitle: media?.title,
            creationDate: article?.createdAt,
            onPress: () => console.log(`Story ${storyIndex + 1} swiped`),
          }))
        : [
            {
              story_id: article?.slug,
              story_image: `${Config.PUBLIC_IMG_STORE_URL}/${article?.thumbnail?.url?.replace(
                '/media/',
                '',
              )}`,
              swipeText: article.title,
              onPress: () => console.log('Default story 1 swiped'),
            },
          ],
    }));

    setData(formattedData);
  };

  useEffect(() => {
    fetch();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPosition(-1);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const onTitlePress = () => navigation.navigate(Routes.VisualStoriesFullBlock);

  return {
    data,
    position,
    navigation, // exported for render if needed
    linkVisual,
    onTitlePress,
  };
};
