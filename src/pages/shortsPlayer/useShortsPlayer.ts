/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useRef, useCallback } from 'react';
import { FlatList, Alert, BackHandler, LayoutRectangle } from 'react-native';
import { OnBufferData, OnLoadData, OnProgressData } from 'react-native-video';
import Share, { ShareOptions } from 'react-native-share';
import Config from 'react-native-config';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useDebouncedCallback } from 'use-debounce';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fetchShortLikeStatus, fetchShorts, postShortLike } from '@src/services/shortsService';
import { getToken } from '@src/utils/helpers';
import { RootStackParamList, Routes } from '@src/route';
import { NavigationProp } from '@react-navigation/native';
import { VideoShort } from '@src/types';
import { useAppSelector } from '@src/slice/store';

type LikeItem = {
  isLiked: boolean;
  likesCount: number;
  id: string;
};

export const useShortsPlayer = (props: { route: { params: { selectedShortId: string } } }) => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const videoRefs = useRef<{ [key: number]: any }>({});
  const flatListRef = useRef<FlatList>(null);
  const previousIndex = useRef(0);

  const [data, setData] = useState<VideoShort[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [videoDurations, setVideoDurations] = useState<{ [key: number]: number }>({});
  const [currentProgress, setCurrentProgress] = useState<{ [key: number]: number }>({});
  const [isBuffering, setIsBuffering] = useState<{ [key: number]: boolean }>({});
  const [isPaused, setIsPaused] = useState(false);
  const [likeCount, setLikeCount] = useState<
    Array<{ isLiked: boolean; likesCount: number; id: string }>
  >([]);
  const [layout, setLayout] = useState<LayoutRectangle>({
    height: 0,
    width: 0,
    x: 0,
    y: 0,
  });
  const { selectedLanguage } = useAppSelector((state) => state.language);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (data.length > 0) {
      const preloadNextVideo = (index: number) => {
        const nextIndex = index + 1;
        const prevIndex = index - 1;

        if (nextIndex < data.length) {
          videoRefs.current[nextIndex]?.seek(0);
        }

        if (prevIndex >= 0) {
          videoRefs.current[prevIndex]?.seek(0);
        }
      };

      preloadNextVideo(selectedIndex);
    }
  }, [selectedIndex, data]);

  const debouncedScroll = useDebouncedCallback((index) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: false,
        viewPosition: 0,
      });
    }
  }, 100);

  const fetch = async () => {
    try {
      const articles = await fetchShorts({ lang: selectedLanguage });
      setData(articles || []);

      const initialIndex = articles?.findIndex(
        (article) => article.id === props.route.params.selectedShortId,
      );

      if (initialIndex !== -1) {
        setSelectedIndex(initialIndex || 0);
        previousIndex.current = initialIndex || 0;
        debouncedScroll(initialIndex);
      }

      const likeObj = await Promise.all(
        (articles || []).map(async (article) => {
          const likeStatus = await fetchShortLikeStatus({ shortsId: article.id });
          return {
            isLiked: likeStatus?.isLiked || false,
            likesCount: likeStatus?.likesCount || 0,
            id: article.id,
          };
        }),
      );

      setLikeCount(likeObj);
    } catch (error) {
      console.error('Error fetching shorts:', error);
    }
  };

  const handleLike = async (_: number, id: string): Promise<void> => {
    const user = await getToken();
    if (!user) {
      Alert.alert('Login Required', 'Please login and try again', [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Login',
          onPress: () => navigation.navigate(Routes.Login, { from: true }),
        },
      ]);
      setIsPaused(true);
      return;
    }

    try {
      let isLike = false;
      const newLikeCount = likeCount.map((item: LikeItem) => {
        if (item?.id === id) {
          isLike = !item.isLiked;
        }
        return item.id === id
          ? {
              ...item,
              likesCount: item.isLiked ? item?.likesCount - 1 : item?.likesCount + 1,
              isLiked: !item.isLiked,
            }
          : item;
      });

      setLikeCount(newLikeCount);

      await postShortLike({
        shortsId: id,
        isLiked: isLike,
      });
    } catch (err: any) {
      Alert.alert('test', err.message, [
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]);
      console.error(err);
    }
  };

  const handleShare = async (title: string, url: string): Promise<void> => {
    const options: ShareOptions = {
      message: title,
      url: `${Config.PUBLIC_CLIENT_URL}/shorts/${url}`,
    };

    try {
      const res = await Share.open(options);
      console.log(res);
    } catch (err) {
      err && console.log(err);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetch();
      return () => {
        // Clean up
        setVideoDurations({});
        setCurrentProgress({});
        setIsPaused(true);
        setIsBuffering({});
      };
    }, []),
  );

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, []);

  const onLoad = (_data: OnLoadData, index: number) => {
    setIsBuffering((prev) => ({ ...prev, [index]: false }));
    setVideoDurations((prev) => ({
      ...prev,
      [index]: _data.duration,
    }));
    setCurrentProgress((prev) => ({
      ...prev,
      [index]: 0,
    }));
  };

  const handleProgress = (video: OnProgressData, index: number) => {
    const duration = videoDurations[index] || 0;
    if (duration > 0) {
      const progress = (video.currentTime / duration) * 100;
      setCurrentProgress((prev) => ({
        ...prev,
        [index]: progress,
      }));
    }
  };

  const handleBuffer = (bufferData: OnBufferData, index: number) => {
    setIsBuffering((prev) => ({ ...prev, [index]: bufferData.isBuffering }));
  };

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: Array<any> }) => {
      const firstVisibleItem = viewableItems[0];
      if (!firstVisibleItem) {
        return;
      }

      const visibleIndex = firstVisibleItem.index;
      if (typeof visibleIndex !== 'number' || visibleIndex === selectedIndex) {
        return;
      }

      const currentVideo = videoRefs.current[selectedIndex];
      if (currentVideo) {
        currentVideo.seek(0);
      }

      setSelectedIndex(visibleIndex);
      previousIndex.current = visibleIndex;
      setIsPaused(false);
    },
    [selectedIndex],
  );

  const getItemLayout = useCallback(
    (_: any, index: number) => ({
      length: layout.height,
      offset: layout.height * index,
      index,
    }),
    [layout.height],
  );

  return {
    data,
    selectedIndex,
    videoRefs,
    flatListRef,
    isPaused,
    setIsPaused,
    isBuffering,
    setIsBuffering,
    currentProgress,
    likeCount,
    layout,
    setLayout,
    insets,
    navigation,
    handleLike,
    handleShare,
    onLoad,
    handleProgress,
    handleBuffer,
    onViewableItemsChanged,
    getItemLayout,
  };
};
