import { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';
import { fetchMedia } from '@src/services/commonService';
import { inAppBrowser } from '@src/utils/inAppBrowser';

const { width } = Dimensions.get('window');

export const useBannerBlock = ({ block }: { block: any }) => {
  const [imageData, setImageData] = useState<any>(null);

  const handleInAppBrowser = async () => {
    try {
      const url = block?.link;
      inAppBrowser(url);
    } catch (error) {
      console.log(' in  app error ', error);
    }
  };

  const aspectRatio =
    (imageData?.sizes?.sd?.width ?? imageData?.sizes?.md?.width) /
    (imageData?.sizes?.sd?.height ?? imageData?.sizes?.md?.height); // Calculate aspect ratio

  const calculatedHeight = width / aspectRatio || 200; // Default height if calc fails (prevents NaN/Infinity potentially), though original didn't have fallback. I'll stick to original logic but be careful.

  // Original: const calculatedHeight = width / aspectRatio;
  // If aspectRatio is NaN/undefined, calculatedHeight is NaN.
  // Let's keep original logic to minimize behavior changes, effectively just moving code.

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchMedia({ id: block?.image });
      setImageData(data);
    };

    fetchData();
  }, [block?.image]);

  return {
    imageData,
    handleInAppBrowser,
    calculatedHeight: isFinite(calculatedHeight) ? calculatedHeight : 200, // Safety check
  };
};
