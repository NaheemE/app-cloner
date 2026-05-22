import { View, Text, ActivityIndicator, TouchableOpacity, Platform } from 'react-native';
import { useCallback } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import InstaStory from 'react-native-insta-story';
import { vs } from '@src/utils/scale';
import { Routes } from '@src/route';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { CustomShare } from '@src/components/CustomShare';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStyles } from './useStyles';
import { useVisualStories } from './useVisualStories';
import { formatDateToIndiaTimeZone } from '@src/utils';
import { useTranslation } from 'react-i18next';
import { useNavigationMode } from 'react-native-navigation-mode';

type Story = {
  story_id: string;
  story_image: string;
  swipeTextCaption: string;
  swipeTextTitle: string | null;
  creationDate: Date;
  onPress?: () => void;
};

export default function VisualStoriesFullBlock() {
  const { t } = useTranslation();
  const { data, loading, colors, isDarkMode } = useVisualStories();
  const styles = useStyles();
  const { navigationMode } = useNavigationMode();
  const insets = useSafeAreaInsets();

  const bottomPadding = () => {
    if (Platform.OS === 'ios') return insets.bottom;
    else {
      const navHeight =
        navigationMode?.interactionMode === 0
          ? vs(navigationMode?.navigationBarHeight * 2)
          : navigationMode?.interactionMode === 2
          ? vs(navigationMode?.navigationBarHeight * 3)
          : vs(navigationMode?.navigationBarHeight * 3);
      return navHeight;
    }
  };

  const renderFooter = useCallback(
    (item: Story) => {
      return (
        <View style={{ ...styles.footer, paddingBottom: bottomPadding() }}>
          <Text style={styles.footerTitle}>{item?.swipeTextTitle}</Text>
          <Text style={styles.footerCaption}>{item?.swipeTextCaption}</Text>
          <Text style={styles.footerDate}>
            {formatDateToIndiaTimeZone(item?.creationDate).formattedDate}
          </Text>
        </View>
      );
    },
    [styles],
  );

  const renderClose = useCallback(
    ({ item, onPress }: { item: Story; onPress?: () => void }) => {
      return (
        <View style={styles.closeComponentContainer}>
          <TouchableOpacity style={styles.backButton} onPress={onPress}>
            <MaterialIcons name="arrow-back" color="white" size={vs(30)} />
          </TouchableOpacity>
          <CustomShare
            color="white"
            slug={item?.story_id}
            title={item?.swipeTextCaption || ''}
            path={`visual-stories/${item?.story_id}`}
            shareText={true}
          />
        </View>
      );
    },
    [styles],
  );

  return (
    <SafeAreaView style={{ ...styles.mainContainer, backgroundColor: colors.background }}>
      <Scroll
        homeHeader
        useFlatList={true}
        data={[]}
        renderItem={() => null}
        ListHeaderComponent={
          <View>
            <Text style={[styles.title, { color: isDarkMode ? '#FFFFFF' : '#0087CD' }]}>
              {t('VISUAL_STORIES')}
            </Text>
            {loading ? (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: vs(450),
                }}
              >
                <ActivityIndicator size={'large'} />
              </View>
            ) : data?.length > 0 ? (
              <InstaStory
                data={data}
                duration={10}
                renderSwipeUpComponent={({ item }: { item: Story }) => renderFooter(item)}
                renderCloseComponent={renderClose}
                storyUserContainerStyle={styles.storyUserContainer}
                listTextStyle={{
                  ...styles.textStyle,
                  color: colors.text,
                }}
                showAvatarText={true}
              />
            ) : (
              <View style={styles.contentCenter}>
                <Text style={styles.noStoriesText}>{t('NO_STORIES_FOUND')}</Text>
              </View>
            )}
          </View>
        }
        style={styles.container}
        screenName={Routes.VisualStoriesFullBlock}
      />
    </SafeAreaView>
  );
}
