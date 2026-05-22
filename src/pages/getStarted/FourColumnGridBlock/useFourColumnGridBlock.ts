import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { fetchConditionalNewsAPI } from '@src/services';
import { useAppSelector } from '@src/slice/store';
import { NavigationProp } from '@src/types/common';
import { FourColumnGridBlockType, FourColumnGridColumnType } from '@src/types/page';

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

function resolveColumnLimit(limit: unknown, fallback = 4): number {
  const parsed = typeof limit === 'string' ? parseInt(limit, 10) : Number(limit);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function normalizeFourColumnBlock(block: FourColumnGridBlockType) {
  const columns = (block?.columns || []).map((column) => ({
    ...column,
    category: getCategoryId(column?.category) ?? column?.category,
    subCategory: getSubCategoryId(column?.subCategory) ?? column?.subCategory,
    limit: resolveColumnLimit(column?.limit, 4),
  }));

  return { ...block, blockType: 'fourColumnGridBlock' as const, columns };
}

export const useFourColumnGridBlock = ({
  block,
  pageSlug,
}: {
  block: FourColumnGridBlockType;
  pageSlug: string;
}) => {
  const navigation = useNavigation<NavigationProp>();
  const selectedLanguage = useAppSelector((state) => state.language.selectedLanguage);

  const [loading, setLoading] = useState(true);
  const [columnEntries, setColumnEntries] = useState<
    { column: FourColumnGridColumnType; articles: any[] }[]
  >([]);

  const fetchBlockData = async () => {
    if (!block?.columns?.length) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const normalizedBlock = normalizeFourColumnBlock(block);

      const apiResponse = await fetchConditionalNewsAPI({
        block: normalizedBlock,
        pageSlug: pageSlug || 'default',
        lang: selectedLanguage,
      });

      const columnsNews = apiResponse?.columnsNews || [];

      const entries = normalizedBlock.columns
        .map((column, index) => {
          const rawArticles = columnsNews[index] || [];
          const articles = rawArticles
            .filter(Boolean)
            .slice(0, resolveColumnLimit(column?.limit, 4));
          return { column, articles };
        })
        .filter(({ column, articles }) => getCategoryId(column?.category) && articles.length > 0);

      setColumnEntries(entries);
    } catch (e) {
      console.log('Error fetching FourColumnGridBlock news:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlockData();
  }, [block?.id, pageSlug, selectedLanguage]);

  return {
    navigation,
    selectedLanguage,
    loading,
    columnEntries,
  };
};
