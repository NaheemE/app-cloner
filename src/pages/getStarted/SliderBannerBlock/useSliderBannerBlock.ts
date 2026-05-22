import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SliderBannerBlockType } from '@src/types/page';
import { NavigationProp } from '@src/types/common';

export const useSliderBannerBlock = ({ block }: { block: SliderBannerBlockType }) => {
  const [data, setData] = useState<any[]>([]);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    setData(block?.slides);
  }, [block]);
  return {
    data,
    navigation,
  };
};
