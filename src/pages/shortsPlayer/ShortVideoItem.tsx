import React from 'react';
import { View, Text, Image, Pressable, ActivityIndicator } from 'react-native';
import Video, { ReactVideoSource } from 'react-native-video';
import { vs } from '@src/utils/scale';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Config from 'react-native-config';
import { useStyles } from './useShortsPlayerStyles';

interface ShortVideoItemProps {
  item: any;
  index: number;
  selectedIndex: number;
  isPaused: boolean;
  isBuffering: Record<number, boolean>;
  currentProgress: Record<number, number>;
  likeCount: Record<number, { isLiked: boolean; likesCount: number }>;
  layout: { height: number; width: number };
  videoRefs: React.MutableRefObject<any[]>;
  setIsPaused: (paused: boolean) => void;
  setIsBuffering: React.Dispatch<React.SetStateAction<Record<number, boolean>>>;
  onLoad: (data: any, index: number) => void;
  handleProgress: (data: any, index: number) => void;
  handleBuffer: (data: any, index: number) => void;
  handleLike: (index: number, id: string) => void;
  handleShare: (title: string, slug: string) => void;
  navigation: any;
}

export const ShortVideoItem = ({
  item,
  index,
  selectedIndex,
  isPaused,
  isBuffering,
  currentProgress,
  likeCount,
  layout,
  videoRefs,
  setIsPaused,
  setIsBuffering,
  onLoad,
  handleProgress,
  handleBuffer,
  handleLike,
  handleShare,
  navigation,
}: ShortVideoItemProps) => {
  const styles = useStyles();
  const isSelected = selectedIndex === index;
  const shouldLoad = Math.abs(index - selectedIndex) <= 1;

  const source: ReactVideoSource = {
    uri: `${Config.PUBLIC_IMG_STORE_URL}/${item?.video?.url?.replace('/media/', '')}`,
    bufferConfig: {
      minBufferMs: 2000,
      maxBufferMs: 5000,
      bufferForPlaybackMs: 1000,
      bufferForPlaybackAfterRebufferMs: 2000,
    },
  };

  return (
    <View style={{ ...styles.newsBlock, height: layout.height }}>
      {shouldLoad && (
        <Video
          ref={(ref) => {
            videoRefs.current[index] = ref;
          }}
          source={source}
          style={{ height: layout.height, width: layout.width }}
          resizeMode="cover"
          paused={!isSelected || isPaused}
          repeat
          onLoad={(_data) => onLoad(_data, index)}
          onLoadStart={() => setIsBuffering((prev) => ({ ...prev, [index]: true }))}
          onProgress={(_data) => handleProgress(_data, index)}
          onBuffer={(_data) => handleBuffer(_data, index)}
          playInBackground={false}
          playWhenInactive={false}
          progressUpdateInterval={500}
          ignoreSilentSwitch="ignore"
        />
      )}
      <Pressable
        style={{ ...styles.overlay, height: layout.height }}
        onPress={() => setIsPaused(!isPaused)}
      >
        {isPaused && isSelected && (
          <Image source={require('../../assets/imgs/play.png')} style={styles.playButton} />
        )}
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <FontAwesome6 name="arrow-left" color={'#fff'} size={vs(20)} style={styles.backIcon} />
        </Pressable>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>{item?.title}</Text>
        </View>
        <View style={styles.actionsContainer}>
          <AntDesign
            name={likeCount[index]?.isLiked ? 'like1' : 'like2'}
            color={likeCount[index]?.isLiked ? 'red' : '#fff'}
            size={vs(30)}
            style={styles.likeIcon}
            onPress={() => handleLike(index, item?.id)}
          />
          <Text style={styles.likeCount}>{likeCount[index]?.likesCount || item?.likes}</Text>
          <FontAwesome6
            name="share"
            color={'#fff'}
            size={vs(30)}
            style={styles.shareIcon}
            onPress={() => handleShare(item?.title, item?.slug)}
          />
          <Text style={styles.shareText}>Share</Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${currentProgress[index] || 0}%` }]} />
        </View>
        {isBuffering[index] && (
          <ActivityIndicator size="large" style={styles.loader} color="#ffffff" />
        )}
      </Pressable>
    </View>
  );
};
