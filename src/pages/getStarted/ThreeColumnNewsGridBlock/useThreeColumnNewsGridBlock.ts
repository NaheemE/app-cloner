import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchCategoryAndSubCategoryData, fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { ThreeColumnNewsGridBlockType } from '@src/types/page';

export function getCategoryId(
  category: string | { id?: string; _id?: string } | undefined,
): string | undefined {
  if (!category) return undefined;
  if (typeof category === 'string') return category;
  return category.id || category._id;
}

export function getSubCategoryId(
  subCategory: string | { id?: string; _id?: string } | undefined,
): string | undefined {
  if (!subCategory) return undefined;
  if (typeof subCategory === 'string') return subCategory;
  return subCategory.id || subCategory._id;
}

export const useThreeColumnNewsGridBlock = ({
  block,
  pageSlug,
}: {
  block: ThreeColumnNewsGridBlockType;
  pageSlug: string;
}) => {
  const navigation = useNavigation<NavigationProp>();
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const [loading, setLoading] = useState(true);
  const [leftNews, setLeftNews] = useState<any[]>([]);
  const [centerNews, setCenterNews] = useState<any[]>([]);
  const [rightNews, setRightNews] = useState<any[]>([]);

  const [leftSubCategories, setLeftSubCategories] = useState<any[]>([]);
  const [rightSubCategories, setRightSubCategories] = useState<any[]>([]);

  const [leftSubCategoryId, setLeftSubCategoryId] = useState<string | null>(null);
  const [rightSubCategoryId, setRightSubCategoryId] = useState<string | null>(null);

  const leftColumnConfig = block?.leftColumn ?? (block as any)?.breakingNews;
  const centerColumnConfig = block?.centerColumn ?? (block as any)?.mainNews;
  const rightColumnConfig = block?.rightColumn ?? (block as any)?.districtNews;

  const fetchInitialData = async () => {
    try {
      setLoading(true);

      const apiResponse = await fetchConditionalNewsAPI({
        block: { ...block, blockType: 'threeColumnNewsGridBlock' },
        pageSlug: pageSlug || 'default',
        lang: selectedLanguage,
      }) || {};

      const leftColumnNews = (
        Array.isArray(apiResponse)
          ? apiResponse
          : (apiResponse.leftColumnNews ?? apiResponse.breakingNews ?? [])
      ).slice(0, 3);

      const centerColumnRaw = Array.isArray(apiResponse)
        ? []
        : (apiResponse.centerColumnCarousel ?? apiResponse.mainNewsCarousel ?? []);
      const centerColumnCarousel = centerColumnRaw.slice(0, 8);

      const rightColumnNews = (
        Array.isArray(apiResponse)
          ? []
          : (apiResponse.rightColumnNews ?? apiResponse.districtNews ?? [])
      ).slice(0, 3);

      setLeftNews(leftColumnNews);
      setCenterNews(centerColumnCarousel);
      setRightNews(rightColumnNews);

      const leftCategoryId = getCategoryId(block?.leftColumn?.category);
      const leftConfigSubId = getSubCategoryId(block?.leftColumn?.subCategory);

      if (leftCategoryId) {
        const leftCatRes = await fetchCategoryAndSubCategoryData({
          id: leftCategoryId,
          lang: selectedLanguage,
        });
        const subCats = leftCatRes?.data?.subCategories || [];
        setLeftSubCategories(subCats);
        const initialSubId = leftConfigSubId || subCats[0]?.id || subCats[0]?._id || null;
        if (initialSubId) {
          setLeftSubCategoryId(initialSubId);
        }
      }

      const rightCategoryId = getCategoryId(block?.rightColumn?.category);
      const rightConfigSubId = getSubCategoryId(block?.rightColumn?.subCategory);

      if (rightCategoryId) {
        const rightCatRes = await fetchCategoryAndSubCategoryData({
          id: rightCategoryId,
          lang: selectedLanguage,
        });
        const subCats = rightCatRes?.data?.subCategories || [];
        setRightSubCategories(subCats);
        const initialSubId = rightConfigSubId || subCats[0]?.id || subCats[0]?._id || null;
        if (initialSubId) {
          setRightSubCategoryId(initialSubId);
        }
      }
    } catch (e) {
      console.log('Error fetching ThreeColumnNewsGridBlock initial data:', e);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeftSubCategoryNews = async (subId: string) => {
    const leftCategoryId = getCategoryId(block?.leftColumn?.category);
    if (!leftCategoryId || !subId) return;
    try {
      const fetched = await fetchConditionalNewsAPI({
        block: {
          blockType: 'newsListBlock',
          category: leftCategoryId,
          subCategory: subId,
          orderBy: block?.leftColumn?.orderBy || 'latest',
          limit: 3,
        },
        pageSlug,
        lang: selectedLanguage,
        limit: 3,
      });
      setLeftNews(Array.isArray(fetched) ? fetched : []);
    } catch (e) {
      console.log('Error fetching Left subcategory news:', e);
    }
  };

  const fetchRightSubCategoryNews = async (subId: string) => {
    const rightCategoryId = getCategoryId(block?.rightColumn?.category);
    if (!rightCategoryId || !subId) return;
    try {
      const fetched = await fetchConditionalNewsAPI({
        block: {
          blockType: 'newsListBlock',
          category: rightCategoryId,
          subCategory: subId,
          orderBy: block?.rightColumn?.orderBy || 'latest',
          limit: 3,
        },
        pageSlug,
        lang: selectedLanguage,
        limit: 3,
      });
      setRightNews(Array.isArray(fetched) ? fetched : []);
    } catch (e) {
      console.log('Error fetching Right subcategory news:', e);
    }
  };

  const handleLeftSubCategoryClick = (subId: string) => {
    setLeftSubCategoryId(subId);
    fetchLeftSubCategoryNews(subId);
  };

  const handleRightSubCategoryClick = (subId: string) => {
    setRightSubCategoryId(subId);
    fetchRightSubCategoryNews(subId);
  };

  useEffect(() => {
    fetchInitialData();
  }, [block?.id, pageSlug, selectedLanguage]);

  return {
    navigation,
    selectedLanguage,
    loading,
    leftNews,
    centerNews,
    rightNews,
    leftSubCategories,
    rightSubCategories,
    leftSubCategoryId,
    rightSubCategoryId,
    handleLeftSubCategoryClick,
    handleRightSubCategoryClick,
  };
};
