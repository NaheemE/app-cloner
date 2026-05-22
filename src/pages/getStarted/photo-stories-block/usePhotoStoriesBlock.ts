import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchPhotoStories, fetchPhotoStory } from '@src/services/photoStoriesService';
import { PhotoStoriesBlockType } from '@src/types/page';
import { PhotoStoryType } from '@src/types/photoStory';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';

export const usePhotoStoriesBlock = ({ block }: { block: PhotoStoriesBlockType }) => {
  const [highlight, setHighlight] = useState<PhotoStoryType>({} as PhotoStoryType);
  const [stories, setStories] = useState<PhotoStoryType[]>([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const highlightRes = await fetchPhotoStory({ id: block.featuredStory || '' });

    const storiesRes = await fetchPhotoStories({ limit: 5, lang: selectedLanguage });

    setHighlight(highlightRes);

    // const selectedStories =
    //   highlightRes?.mediaItems?.length > 0 ? highlightRes?.mediaItems : storiesRes?.docs;
    setStories(storiesRes?.docs);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onStoryPress = (slug: string) => {
    navigation.navigate(Routes.PhotoStoriesPage, { slug });
  };

  return {
    highlight,
    stories,
    onStoryPress,
    navigation,
  };
};
