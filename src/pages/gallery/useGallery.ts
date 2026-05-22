import { useState, useEffect } from 'react';
import { fetchPhotoStories } from '@src/services/photoStoriesService';
import { GALLERY_PAGE_LIMIT } from '@src/data/constants';
import { useAppSelector } from '@src/slice/store';
import { PhotoStoryListType } from '@src/types/photoStory';

export const useGallery = () => {
  const [photoStories, setPhotoStories] = useState<PhotoStoryListType>({} as PhotoStoryListType);
  const [filters, setFilters] = useState({
    limit: GALLERY_PAGE_LIMIT,
    page: 1,
  });
  const [loading, setLoading] = useState(false);
  const { selectedLanguage } = useAppSelector((state) => state.language);

  const fetch = async () => {
    setLoading(true);
    const data = await fetchPhotoStories({
      limit: filters?.limit,
      page: filters?.page,
      lang: selectedLanguage,
    });
    setPhotoStories((prev) => ({
      ...data,
      docs: [...(prev?.docs || []), ...(data?.docs || [])],
    }));
    setLoading(false);

    if (!data || data instanceof Error) {
      return null;
    }
  };

  const showLoadMore = photoStories?.docs?.length < photoStories?.totalDocs;

  const handleLoadMore = () => setFilters((prev) => ({ ...prev, page: prev?.page + 1 }));

  useEffect(() => {
    fetch();
  }, [filters?.page]);

  return {
    photoStories,
    loading,
    showLoadMore,
    handleLoadMore,
  };
};
