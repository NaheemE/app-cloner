import { Text, View, FlatList, Pressable } from 'react-native';
import { useTopFilterStyles } from './useStyles';
import { navigate } from '@src/navigation/main';
import { Routes } from '@src/route';
import { vs } from '@src/utils';
import { useTranslation } from 'react-i18next';
import HeaderSkeleton from '../loaders/headerSkeleton';
import { TopBarCategoriesType } from '@src/types';

function TopFilters({ data, loading }: { data: TopBarCategoriesType[]; loading: boolean }) {
  const { t } = useTranslation();
  const styles = useTopFilterStyles();

  if (!data) {
    return null;
  }

  const combinedData = [{ name: t('LATEST_NEWS'), slug: 'all-news' }, ...data];

  return (
    <View style={{ marginTop: vs(10) }}>
      {loading ? (
        <HeaderSkeleton />
      ) : (
        <FlatList
          style={styles.flatList}
          data={combinedData}
          horizontal
          keyExtractor={(item, index) => (item?.name ? `${item.name}-${index}` : `${index}`)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          renderItem={({ item, index }) => {
            return (
              <Pressable
                onPress={() =>
                  index === 0
                    ? navigate(Routes.NewsListSection, {
                        title: t('LATEST_NEWS'),
                        slug: item?.slug,
                      })
                    : navigate(Routes.Category, { slug: item?.slug, title: item.name })
                }
                style={styles.itemContainer}
              >
                <Text style={styles.itemText}>{item.name}</Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
}

export default TopFilters;
