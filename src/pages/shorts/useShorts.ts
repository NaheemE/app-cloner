import { useCallback, useEffect, useState } from 'react';
import { BackHandler } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { fetchShorts } from '@src/services/shortsService';
import { resetToHome, navigate } from '@src/navigation/main';
import { VideoShort } from '@src/types';
import { useAppSelector } from '@src/slice/store';
import { Routes } from '@src/route';
import { CustomTheme } from '@src/utils/theme';

export const useShorts = () => {
  const [data, setData] = useState<VideoShort[]>([]);
  const [loading, setLoading] = useState(true);
  const { colors } = useTheme() as CustomTheme;
  const { selectedLanguage: lang } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchShorts({ lang });
    setData(articles || []);
    setLoading(false);
  };

  useEffect(() => {
    fetch();

    const backAction = () => {
      resetToHome();
      return true;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, []);

  const handleShortPress = useCallback((item: VideoShort) => {
    navigate(Routes.ShortsPlayer, { selectedShortId: item.id });
  }, []);

  return {
    data,
    loading,
    colors,
    fetch,
    handleShortPress,
  };
};
