import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice';
import { TwoMainNewsWithVerticallyScrolledListType } from '@src/types';
import { vs } from '@src/utils';
import { useEffect, useState } from 'react';
import {
  cancelAnimation,
  Easing,
  SharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

export const useTwoMainNews = (
  block: TwoMainNewsWithVerticallyScrolledListType,
  pageSlug: string,
  translateY: SharedValue<number>,
) => {
  const [data, setData] = useState<any[]>([]);
  const { selectedLanguage } = useAppSelector((store) => store.language);

  const fetchArticles = async () => {
    const totalLimit = 2 + (block.listLimit || 10);
    const articlesBlock = {
      ...block,
      limit: totalLimit,
    };
    try {
      const response = await fetchConditionalNewsAPI({
        block: articlesBlock,
        pageSlug,
        lang: selectedLanguage,
      });
      setData(response);
    } catch (error) {
      console.log('useHorizontalNewsCarousel Error', error);
    }
  };

  useEffect(() => {
    const listDataLength = data?.slice(2)?.length;
    if (!listDataLength) return;

    const singleListHeight = listDataLength * vs(120);
    const visibleContainerHeight = vs(240);

    if (singleListHeight > visibleContainerHeight) {
      const distance = -singleListHeight;
      const duration = listDataLength * 4000;

      const timeoutId = setTimeout(() => {
        translateY.value = withRepeat(
          withTiming(distance, { duration, easing: Easing.linear }),
          -1,
          false,
        );
      }, 2000);

      return () => {
        clearTimeout(timeoutId);
        cancelAnimation(translateY);
      };
    }
  }, [data, translateY]);

  useEffect(() => {
    fetchArticles();
  }, []);

  return { data };
};
