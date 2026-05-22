import React from 'react';
import { View, Text, FlatList } from 'react-native';
import {
  CategoryWithImageGridBlockCard,
  CategoryWithImageGridBlockType,
} from '@src/types/page';
import { useStyles } from './useStyles';
import { useCategoryCard } from './useCategoryWithImageGridBlock';
import FullSizeSkeleton from '@src/components/loaders/fullSizeSkeleton';

const CategoryWithImageGridBlock = ({ block }: { block: CategoryWithImageGridBlockType }) => {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <FlatList
        data={block?.categories}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => <CategoryCard category={item} index={index} />}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const CategoryCard = ({
  category,
}: {
  category: CategoryWithImageGridBlockCard;
  index: number;
}) => {
  const { subCategory, loading } = useCategoryCard({ category });
  const styles = useStyles();

  if (loading) {
    return <FullSizeSkeleton />; // Or a smaller skeleton suitable for a card?
    // Using FullSizeSkeleton as placeholder, user might have specific loader.
    // The previous code (before I potentially deleted edits? No I see diffs in conversation history) used FullSizeSkeleton.
    // Wait, step 440 added FullSizeSkeleton support. I should include it.
  }

  return (
    <View style={styles.card}>
      <View style={styles.textContainer}>
        <Text style={styles.subCategoryText}>{subCategory?.name}</Text>
      </View>
    </View>
  );
};

export default CategoryWithImageGridBlock;
