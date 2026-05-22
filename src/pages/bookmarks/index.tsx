/* eslint-disable react/no-unstable-nested-components */
import { Text, View } from 'react-native';
import ListSkeleton from '@src/components/loaders/listSkeleton';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';
import { useBookmarks } from './useBookmarks';
import { BookMarkTabs, NewsItem } from '@src/components';

const BookMarks = () => {
  const {
    tabs,
    activeTab,
    setActiveTab,
    loading,
    currentData,
    handleBookmark,
    handleShare,
    handleNavigation,
    getItemSummary,
    t,
  } = useBookmarks();

  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <View style={styles.container}>
      {/* @ts-ignore logic is handled */}
      <BookMarkTabs tabs={tabs} activeTab={activeTab} onTabPress={setActiveTab} />
      {loading ? (
        <ListSkeleton isSavedNews />
      ) : (
        <View>
          {currentData.length > 0 ? (
            currentData.map((item, index) => (
              <NewsItem
                key={index}
                item={item}
                onPress={() => handleNavigation(item)}
                onBookmark={handleBookmark}
                onShare={handleShare}
                getItemSummary={getItemSummary}
              />
            ))
          ) : (
            <Text style={[styles.emptyText, { color: colors.text }]}>
              {t('NO_BOOKMARKS_FOUND')}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};
export default BookMarks;
