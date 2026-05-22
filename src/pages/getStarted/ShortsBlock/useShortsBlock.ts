import { useEffect, useState } from 'react';
import { fetchShorts } from '@src/services/shortsService';
import { useAppSelector } from '@src/slice/store';
import { VideoShort } from '@src/types';
import { navigate } from '@src/navigation'; 
import { Routes } from '@src/route';

export const useShortsBlock = ({ block }: { block: any }) => {
  const [data, setData] = useState<VideoShort[]>([]);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    const articles = await fetchShorts({
      limit: 30,
      lang: selectedLanguage,
    });

    setData(articles || []);
  };

  useEffect(() => {
    fetch();
  }, []);

  const onShortPress = (item: VideoShort) => {
    navigate(Routes.SingleShortPlayer, { data: item });
  };

  return {
    data,
    onShortPress,
  };
};
