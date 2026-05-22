import { View, Text, Platform, TouchableOpacity } from 'react-native';
import InstaStory from 'react-native-insta-story';
import { CustomShare } from '@src/components/CustomShare';
import NewsTitle from '@src/components/newsTitle';
import { s, vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { useStyles } from './useStyles';
import { useVisualStoriesBlock } from './useVisualStoriesBlock';
import { formatDateToIndiaTimeZone } from '@src/utils';
import { useNavigationMode } from 'react-native-navigation-mode';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCallback } from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

type Story = {
  story_id: string;
  story_image: string;
  swipeTextCaption: string;
  swipeTextTitle: string | null;
  creationDate: Date;
  onPress?: () => void;
};

export default function VisualStoriesBlock({ route }: any) {
  const { data, position, linkVisual, onTitlePress } = useVisualStoriesBlock({ route });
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

  const renderFooter = (item: any) => {
    return (
      <View
        style={{
          ...styles.footer,
          paddingBottom: bottomPadding(),
        }}
      >
        <Text style={styles.footerTitle}>{item?.swipeTextTitle}</Text>
        <Text style={styles.footerCaption}>{item?.swipeTextCaption}</Text>
        <Text
          style={{
            ...styles.footerCaption,
            marginVertical: s(5),
            fontFamily: FONT_FAMILY.INTER_BOLD,
            fontSize: s(14),
          }}
        >
          {formatDateToIndiaTimeZone(item?.creationDate).formattedDate}
        </Text>
      </View>
    );
  };

  if (!data || !data?.length) {
    return null;
  }

  return (
    <View style={styles.mainContainer}>
      <NewsTitle title={'Visual Stories'} onPress={onTitlePress} />
      <InstaStory
        data={data}
        duration={10}
        renderSwipeUpComponent={({ item }) => renderFooter(item)}
        openOnStart={linkVisual ? true : false}
        position={position !== -1 ? position : undefined}
        renderCloseComponent={renderClose}
        storyUserContainerStyle={styles.userContainerStyle}
        listTextStyle={styles.listTextStyle}
        showAvatarText={true}
      />
    </View>
  );
}
