import React from 'react';
import { View, ScrollView } from 'react-native';
import SidebarNewsListBlock from '@src/pages/getStarted/SidebarNewsListBlock';
import VisualStoriesBlock from '@src/pages/getStarted/visual-stories-block';
import FeaturedNewsWithThumbnails from '@src/pages/getStarted/FeaturedNewsWithThumbnails';
import ShowCategoryGridBox from './ShowCategoryGridBox';
import NewsListUnderImageBlock from '@src/pages/getStarted/news-list-under-image-block';
import NewsListBlockServer from '@src/pages/getStarted/NewsListBlock/NewsListBlockServer';
import { useStyles } from './useShowCategoryStyles';

type SubCategory = {
  id: string;
  name: string;
  categoryId: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  meta: Record<string, any>;
  sortOrder: number;
};

type Category = {
  type: 'CATEGORY';
  _id: string;
  id: string;
  name: string;
  status: 'active' | 'inactive';
  isSpecialCategory: boolean;
  slug: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  meta: Record<string, any>;
  sortOrder: number;
  subCategories: SubCategory[];
};

export default function ShowCategory({ category }: { category: Category }) {
  const styles = useStyles();

  let subCategoryBlocks: JSX.Element[] = [];

  if (category?.subCategories && category?.subCategories.length) {
    category.subCategories?.forEach((sub, idx) => {
      switch (idx) {
        case 0:
          subCategoryBlocks.push(
            <View key={`featured-${idx}`}>
              <FeaturedNewsWithThumbnails
                block={{
                  id: '',
                  blockType: 'categorisedNews',
                  category: category?.id,
                  subCategory: sub?.id,
                  title: sub?.name,
                  titleAlignment: 'left',
                  orderBy: 'latest',
                }}
                pageSlug={`default_${category?.id}_${sub?.id}`}
              />
            </View>,
          );
          break;
        case 1:
          subCategoryBlocks.push(
            <View key={`newslist-${idx}`}>
              <NewsListUnderImageBlock
                block={{
                  id: '',
                  blockType: 'news-list-under-image-block',
                  category: category?.id,
                  subCategory: sub?.id,
                  title: sub?.name,
                  orderBy: 'latest',
                }}
                pageSlug="default"
              />
            </View>,
          );
          break;
        case 2:
          subCategoryBlocks.push(
            <View key={`newslist-${idx}`}>
              <NewsListUnderImageBlock
                block={{
                  id: '',
                  blockType: 'news-list-under-image-block',
                  category: category?.id,
                  subCategory: sub?.id,
                  title: sub?.name,
                  orderBy: 'latest',
                }}
                pageSlug="default"
              />
            </View>,
          );
          break;
        case 3:
          subCategoryBlocks.push(
            <View key={`grid-${idx}`}>
              <ShowCategoryGridBox
                block={{
                  id: '',
                  blockType: 'newsGridBlock',
                  title: sub?.name,
                  category: category?.id,
                  subCategory: sub?.id,
                  orderBy: 'latest',
                  limit: 6,
                  maxColumns: 3,
                }}
                pageSlug={`default_${category?.slug}_${sub?.slug}`}
              />
            </View>,
          );
          break;
        case 4:
          subCategoryBlocks.push(
            <View key={`grid-${idx}`}>
              <NewsListBlockServer
                block={{
                  id: '',
                  blockType: 'newsListBlock',
                  title: sub?.name,
                  category: category?.id,
                  subCategory: sub?.id,
                  orderBy: 'latest',
                  limit: 8,
                  maxColumns: 2,
                  bottomText: 'category',
                }}
                pageSlug={`default_${category?.slug}_${sub?.slug}`}
              />
            </View>,
          );
          break;
        default:
          subCategoryBlocks.push(
            <View key={`list-${idx}`}>
              <NewsListBlockServer
                block={{
                  id: '',
                  blockType: 'newsListBlock',
                  title: sub?.name,
                  category: category?.id,
                  subCategory: sub?.id,
                  orderBy: 'latest',
                  limit: 8,
                  maxColumns: 2,
                  bottomText: 'category',
                }}
                pageSlug={`default_${category?.slug}_${sub?.slug}`}
              />
            </View>,
          );
          break;
      }
    });
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.contentContainer}>
        {/* <View style={styles.generalNewsBlock}>
          <NewsListBlockServer
            block={{
              id: '',
              blockType: 'newsListBlock',
              title: 'General News',
              category: category?.id,
              orderBy: 'latest',
              limit: 6,
              maxColumns: 2,
              bottomText: 'date',
            }}
            pageSlug={`default_${category?.id}_general`}
          />
        </View> */}

        <View style={styles.mainContent}>
          {subCategoryBlocks?.length
            ? subCategoryBlocks.map((sub, index) => <View key={'news' + index}>{sub}</View>)
            : null}
        </View>

        <View>
          <SidebarNewsListBlock
            block={{
              id: '',
              blockType: 'sidebarNewsListBlock',
              title: "Don't Miss It",
              category: category?.id,
              orderBy: 'latest',
              limit: 5,
              showNumber: true,
            }}
            pageSlug={`default_${category?.slug}`}
          />
        </View>
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.mainContent}>
          <VisualStoriesBlock
            block={{
              id: '',
              blockType: '',
              title: 'Visual Stories',
              tagColor: '#FFE600',
            }}
          />
        </View>
      </View>
    </ScrollView>
  );
}
