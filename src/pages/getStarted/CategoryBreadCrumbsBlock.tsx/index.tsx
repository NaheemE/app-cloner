import React from 'react';
import { CategoryBreadcrumbBlockType } from '@src/types/page';
import SubCategoryList from '@src/components/subCategoryList';
import { useCategoryBreadcrumbBlock } from './useCategoryBreadcrumbBlock';

const CategoryBreadcrumbBlock = ({ block }: { block: CategoryBreadcrumbBlockType }) => {
  const { data } = useCategoryBreadcrumbBlock({ block });

  return (
    <>
      <SubCategoryList listData={data?.subCategories} />
    </>
  );
};

export default CategoryBreadcrumbBlock;
