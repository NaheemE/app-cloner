import { useEffect, useState } from 'react';
import { useTheme } from '@react-navigation/native';
import Config from 'react-native-config';
import { getApiLevel } from 'react-native-device-info';
import { fetchSingleVisualStory, fetchVisualStories } from '@src/services/visualStoriesService';
import { useAppSelector } from '@src/slice/store';
import { CustomTheme } from '@src/utils/theme';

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

export const useVisualStories = () => {
  const [data, setData] = useState<FormattedStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiLevel, setApiLevel] = useState<number | null>(null);
  const { colors } = useTheme() as CustomTheme;
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchVisualStories({ limit: 40, lang: selectedLanguage });
    const slugs = articles?.map((story) => story?.slug);
    const detailedStory = await Promise.all(
      slugs.map((slug) => fetchSingleVisualStory({ slug: slug })),
    );

    const formattedData = detailedStory.map((article, index) => ({
      user_id: index + 1,
      user_image: article?.thumbnail?.url,
      user_name: article.title || 'Unknown User',
      stories: article.mediaItems?.length
        ? article.mediaItems.map((media, storyIndex) => ({
            story_id: article?.slug,
            story_image: media?.media?.url,
            swipeTextCaption: media?.caption || 'Swipe for more',
            swipeTextTitle: media?.title,
            creationDate: new Date(article?.createdAt),
            onPress: () => console.log(`Story ${storyIndex + 1} swiped`),
          }))
        : [
            {
              story_id: article?.slug,
              story_image: `${Config.PUBLIC_IMG_STORE_URL}/${article?.thumbnail?.url?.replace(
                '/media/',
                '',
              )}`,
              swipeTextCaption: article.title || 'No caption',
              swipeTextTitle: null,
              creationDate: new Date(article?.createdAt),
              onPress: () => console.log('Default story 1 swiped'),
            },
          ],
    }));

    setData(formattedData);
    setLoading(false);
  };

  useEffect(() => {
    // getApiLevel()?.then((level) => {
    //   setApiLevel(level);
    // });
    fetch();
  }, []);

  return {
    data,
    loading,
    colors,
    isDarkMode,
  };
};
