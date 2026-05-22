/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState, useRef, useCallback } from 'react';
import { Alert } from 'react-native';
import Share from 'react-native-share';
import Config from 'react-native-config';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {
  fetchShortLikeStatus,
  fetchSingleShortMetaData,
  postShortLike,
} from '@src/services/shortsService';
import { getToken } from '@src/utils/helpers';
import { NavigationProp } from '@src/types/common';
import { Routes } from '@src/route';

export const useSingleShortPlayer = (props: any) => {
  const [data, setData] = useState<any>({});
  const [selectedIndex, setSelectedIndex] = useState(false);
  const videoRefs = useRef(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState<any>();
  const [likeStatus, setLikeStatus] = useState<any>([]);

  const navigation = useNavigation<NavigationProp>();

  const handleProgress = (video: any) => {
    setCurrentProgress((video.currentTime / videoDuration) * 100);
  };

  const fetch = async () => {
    try {
      const metaData = await fetchSingleShortMetaData({
        slug: props?.route?.params?.linkShort
          ? props?.route?.params?.linkShort
          : props?.route?.params?.data?.slug,
      });
      setData(metaData);

      // Call fetchLikes after setting data
      fetchLikes(metaData?.id);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchLikes = async (shortsId?: string) => {
    try {
      const response = await fetchShortLikeStatus({
        shortsId: shortsId || props?.route?.params?.data?.id,
      });
      setLikeStatus(response);
    } catch (error) {
      console.log('fetch likes error', error);
    }
  };

  const handleLike = async () => {
    const user = await getToken();
    if (user) {
      try {
        const newLikeState = !isLiked;
        await postShortLike({
          shortsId: props?.route?.params?.data?.id ? props?.route?.params?.data?.id : data?.id,
          isLiked: newLikeState,
        });
        setIsLiked(newLikeState);
        setLikeCount((prev: any) => (newLikeState ? prev + 1 : prev - 1));
      } catch (err) {
        console.log(err);
      }
    } else {
      Alert.alert('Login Required', 'Please login and try again', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'Login',
          onPress: () => navigation.navigate(Routes.Login, { from: true }),
        },
      ]);
    }
  };

  const handleShare = (title: string, url: string) => {
    const options = {
      message: title || data?.title,
      url: `${Config.PUBLIC_CLIENT_URL}/shorts/${url || data?.slug}`,
    };

    Share.open(options)
      .then((res) => {
        console.log(res);
      })
      .catch((err) => {
        err && console.log(err);
      });
  };

  useFocusEffect(
    useCallback(() => {
      fetchLikes();
    }, [props?.route?.params]),
  );

  useEffect(() => {
    if (likeStatus) {
      setIsLiked(likeStatus?.isLiked);
      setLikeCount(likeStatus?.likesCount);
    }
  }, [likeStatus]);

  useEffect(() => {
    fetch();
  }, [props?.route?.params]);

  const onLoad = (data: any) => {
    setVideoDuration(data.duration);
  };

  return {
    data,
    selectedIndex,
    setSelectedIndex,
    videoRefs,
    currentProgress,
    isLiked,
    likeCount,
    navigation,
    handleProgress,
    handleLike,
    handleShare,
    onLoad,
  };
};
