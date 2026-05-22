import { FlatList, Image, Text, View } from 'react-native';
import ImageView from 'react-native-image-viewing';
import Config from 'react-native-config';
import Icon from 'react-native-vector-icons/AntDesign';
import Header from '@src/components/header/header';
import Scroll from '@src/components/bottomNavigation/ScrollViewWithBottomTab';
import { vs } from '@src/utils/scale';
import LoadMoreButton from '@src/components/loadMoreButton/LoadMoreButton';
import { useStyles } from './useStyles';
import { usePhotographers } from './usePhotographers';
import { PhotoItem } from './PhotoItem';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { isIOS } from '@src/utils';
import { useNavigationMode } from 'react-native-navigation-mode';
const placeholder = require('@src/assets/imgs/placeholderText.jpg');

const Photographers = (props: any) => {
  const { t } = useTranslation();
  const {
    data,
    loading,
    currentIndex,
    isVisible,
    setIsVisible,
    showLoadMore,
    imageList,
    openImageViewer,
    handleLoadMore,
  } = usePhotographers(props);
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { navigationMode } = useNavigationMode();

  const bottomPadding = () => {
    if (isIOS) return insets.bottom;
    else return navigationMode?.navigationBarHeight * 1.5;
  };

  const footerView = (imageIndex: number) => (
    <View style={{ ...styles.footer, paddingBottom: bottomPadding() }}>
      <Text style={styles.title}>{data?.results[imageIndex]?.caption}</Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.headerTop}>
        <Text style={styles.photographerName}>{data?.photographer?.firstName}</Text>
        <Icon name="close" size={vs(25)} color="white" onPress={() => setIsVisible(false)} />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Header back />
      <Scroll>
        <View style={styles.container}>
          <Text style={styles.header}>{t('PHOTOGRAPHER')}</Text>
          <View style={styles.photographerInfo}>
            <Image
              source={
                data?.photographer?.profilePicture?.filename
                  ? {
                      uri: `${
                        Config.PUBLIC_IMG_STORE_URL
                      }/${data?.photographer?.profilePicture?.filename?.replace('/media/', '')}`,
                    }
                  : placeholder
              }
              style={styles.profileImg}
            />
            <Text style={styles.PhotographerNameText}>
              {data?.photographer?.firstName} {data?.photographer?.lastName}
            </Text>
            <Text style={styles.photographerText}>{t('PHOTOGRAPHER')}</Text>
            <View style={styles.countContainer}>
              <Text style={styles.countText}>
                {data?.totalDocs}
                {t('PHOTOS')}
              </Text>
            </View>
          </View>

          <FlatList
            data={data?.results}
            renderItem={({ item, index }) => (
              <PhotoItem item={item} index={index} onPress={openImageViewer} />
            )}
            keyExtractor={({ _id }, index) => _id?.toString() || index.toString()}
            scrollEnabled={false}
          />
          {showLoadMore && (
            <View style={styles.loadMoreContainer}>
              <LoadMoreButton loading={loading} onLoadMore={handleLoadMore} />
            </View>
          )}
        </View>
        <ImageView
          images={imageList}
          imageIndex={currentIndex}
          visible={isVisible}
          onRequestClose={() => setIsVisible(false)}
          swipeToCloseEnabled={true}
          doubleTapToZoomEnabled={true}
          presentationStyle="fullScreen"
          animationType="slide"
          FooterComponent={({ imageIndex }) => footerView(imageIndex)}
          HeaderComponent={() => renderHeader()}
        />
      </Scroll>
    </SafeAreaView>
  );
};
export default Photographers;
