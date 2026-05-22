import { useState, useEffect } from 'react';
import Config from 'react-native-config';
import { fetchSinglePhotographerPhotos } from '@src/services/photoStoriesService';
import { PhotogrpaherPhotosType } from '@src/types/photoStory';

export const usePhotographers = (props: any) => {
  const [data, setData] = useState<PhotogrpaherPhotosType>({} as PhotogrpaherPhotosType);
  const [filters, setFilters] = useState({
    limit: 10,
    page: 1,
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const { id } = props?.route?.params;

  const handleLoadMore = () => {
    setFilters((prev) => ({ ...prev, page: prev?.page + 1 }));
  };

  const showLoadMore = data?.results?.length < data?.totalDocs;

  const imageList = data?.results?.map((item, index) => ({
    uri: `${Config.PUBLIC_IMG_STORE_URL}/${item?.media?.sizes?.sd?.filename}`,
    key: item?.media?.id || index.toString(),
  }));

  const openImageViewer = (index: number) => {
    setCurrentIndex(index);
    setIsVisible(true);
  };

  const fetchPhotographerInfo = async () => {
    setLoading(true);
    const result = await fetchSinglePhotographerPhotos({
      slug: id,
      limit: filters?.limit,
      page: filters?.page,
    });
    setData((prev) => ({
      ...result,
      results: [...(prev?.results || []), ...(result?.results || [])],
    }));
    setLoading(false);
  };

  useEffect(() => {
    fetchPhotographerInfo();
  }, [filters?.page]);

  return {
    data,
    loading,
    filters,
    currentIndex,
    isVisible,
    setIsVisible,
    showLoadMore,
    imageList,
    openImageViewer,
    handleLoadMore,
    fetchPhotographerInfo,
  };
};
