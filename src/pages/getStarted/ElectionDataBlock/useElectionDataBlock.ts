import { useEffect, useState } from 'react';
import { Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchSpecialEvents } from '@src/services/commonService';
import { ElectionDataBlockType, ElectionDataType } from '@src/types/page';
import { Routes } from '@src/route';
import { NavigationProp } from '@src/types/common';
import showToast from '@src/utils/showToast';

export const useElectionDataBlock = ({ block }: { block: ElectionDataBlockType }) => {
  const [data, setData] = useState<ElectionDataType | null>(null);
  const [visibleContentIndex, setVisibleContentIndex] = useState(0);
  const animatedValue = useState(new Animated.Value(0.2))[0];
  const navigation = useNavigation<NavigationProp>();
  const ITEMS_TO_SHOW = data?.showPreviousYear ? 4 : 3;
  const ROTATION_INTERVAL = 5000; // 5 seconds
  const [selectedNews, setSelectedNews] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchSpecialEvents();
      setData(result?.electionData);
    };

    if (block) {
      if (block?.dataSource !== 'static') {
        fetchData();
      } else {
        setData(block?.electionData);
      }
    }
  }, [block]);

  useEffect(() => {
    if (!data?.contentWithLinks?.length) {
      return;
    }

    const maxStartIndex = Math.max(0, data.contentWithLinks?.length - ITEMS_TO_SHOW);
    const interval = setInterval(() => {
      setVisibleContentIndex((prevIndex) =>
        prevIndex >= maxStartIndex ? 0 : prevIndex + ITEMS_TO_SHOW,
      );
    }, ROTATION_INTERVAL);

    return () => clearInterval(interval);
  }, [data?.contentWithLinks?.length]);

  const getVisibleContent = () => {
    if (!data?.contentWithLinks?.length) {
      return [];
    }
    return data.contentWithLinks.slice(visibleContentIndex, visibleContentIndex + ITEMS_TO_SHOW);
  };

  const navigateToDetailsPage = (item: any) => {
    setSelectedNews(item?.id);
    if (!item?.link) {
      showToast('Something went wrong');
      return;
    }
    const slug = item?.link?.split('/');
    navigation.navigate(Routes.DetailsPage, {
      slug: slug ? slug[slug.length - 1] : '',
    });
  };

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 0.9,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0.2,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return {
    data,
    animatedValue,
    getVisibleContent,
    navigateToDetailsPage,
    selectedNews,
  };
};
