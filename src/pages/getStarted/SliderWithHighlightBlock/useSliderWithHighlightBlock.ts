import { useState, useEffect } from 'react';
import { fetchSpecialEvents } from '@src/services/commonService';
import { SliderWithHighlightBlockType } from '@src/types/page';

export const useSliderWithHighlightBlock = ({ block }: { block: SliderWithHighlightBlockType }) => {
  const [data, setData] = useState<{ highlights: []; imageTexts: [] }>({
    highlights: [],
    imageTexts: [],
  });

  const colors = ['#777ca2', '#409248', '#236abc', '#f44339', '#f9a42b', '#f36c2d'];

  useEffect(() => {
    const fetchData = async () => {
      const result = await fetchSpecialEvents();
      setData(result);
    };

    if (block) {
      if (block?.dataSource !== 'static') {
        fetchData();
      } else {
        setData({ highlights: block?.highlights || [], imageTexts: block?.imageTexts || [] });
      }
    }
  }, [block]);

  return {
    data,
    colors,
  };
};
