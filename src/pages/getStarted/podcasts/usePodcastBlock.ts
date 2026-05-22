import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchPodcast } from '@src/services/podcastService';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';

export const usePodcastBlock = ({ block }: { block: any }) => {
  const [podcasts, setPodcasts] = useState([]);
  const navigation = useNavigation<NavigationProp>();
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const loadPodcasts = async () => {
    try {
      const podcastData = await fetchPodcast({
        limit: 4,
        page: 1,
        lang: selectedLanguage,
      });
      setPodcasts(podcastData?.docs || []);
    } catch (error) {
      console.error('Failed to fetch podcasts', error);
    }
  };

  useEffect(() => {
    loadPodcasts();
  }, []);

  const onTitlePress = () =>
    navigation.navigate(Routes.SubCategory, {
      title: block?.title,
      podcast: true,
    });

  const onPodcastPress = (podcast: any) => {
    navigation.navigate(Routes.DetailsPage, {
      slug: podcast?.slug,
      isPodcast: true,
      podCastData: podcast,
    });
  };

  return {
    podcasts,
    navigation,
    onTitlePress,
    onPodcastPress,
  };
};
