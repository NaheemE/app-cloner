import React from 'react';
import { ScrollView, View } from 'react-native';
import { vs } from '@src/utils/scale';
import NewsTitle from '@src/components/newsTitle';
import { SpecialBlockType } from '@src/types/page';
import { useStyles } from './useStyles';
import { useSpecialBlock } from './useSpecialBlock';
import { CategoryCircle } from './CategoryCircle';

export default function SpecialBlock({ block }: { block: SpecialBlockType }) {
  const { data, loading, handlePress, onCategoryPress } = useSpecialBlock({ block });
  const styles = useStyles();

  if (loading || !data.length) {
    return null;
  }

  return (
    <View style={{ paddingHorizontal: vs(10), marginBottom: vs(10) }}>
      <NewsTitle title="PrajaSakti Special" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {block.categoryAndLink && block.categoryAndLink?.length > 0
          ? block.categoryAndLink.map((category, index) => {
              const categoryDetails = data?.find((item) => item.id === category.category);
              return (
                <CategoryCircle
                  key={index}
                  category={categoryDetails}
                  onPress={() => onCategoryPress(category, categoryDetails)}
                />
              );
            })
          : data?.slice(0, block.limit ?? 5)?.map((category, index) => {
              return (
                <CategoryCircle
                  key={index}
                  category={category}
                  onPress={() =>
                    handlePress({
                      slug: category?.slug,
                      title: category?.name,
                    })
                  }
                />
              );
            })}
      </ScrollView>
    </View>
  );
}
