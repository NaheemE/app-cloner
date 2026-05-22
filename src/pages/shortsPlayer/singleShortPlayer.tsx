import React from 'react';
import { View, Text, Image, Dimensions, TouchableOpacity, Pressable } from 'react-native';
import Video from 'react-native-video';
import { s } from '@src/utils/scale';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Config from 'react-native-config';
import { Routes } from '@src/route';
import { useStyles } from './useSingleShortPlayerStyles';
import { useSingleShortPlayer } from './useSingleShortPlayer';

export default function SingleShortPlayer(props: any) {
  const {
    data,
    selectedIndex,
    setSelectedIndex,
    videoRefs,
    currentProgress,
    isLiked,
    likeCount,
    navigation,
    handleProgress,
    handleLike,
    handleShare,
    onLoad,
  } = useSingleShortPlayer(props);

  const styles = useStyles();

  return (
    <View style={{ flex: 1 }}>
      <Video
        ref={videoRefs}
        source={{
          uri: `${Config.PUBLIC_IMG_STORE_URL}/${
            data?.video
              ? data?.video?.url?.replace('/media/', '')
              : props?.route?.params?.data?.video?.url?.replace('/media/', '')
          }`,
        }}
        style={styles.video}
        resizeMode="cover"
        paused={selectedIndex}
        repeat
        onLoad={onLoad}
        onProgress={handleProgress}
      />
      <TouchableOpacity
        style={styles.overlay}
        onPress={() => {
          setSelectedIndex(!selectedIndex);
        }}
      >
        {selectedIndex ? (
          <Image source={require('../../assets/imgs/play.png')} style={styles.playIcon} />
        ) : (
          <></>
        )}
        <Pressable onPress={() => navigation.navigate(Routes.Shorts)} style={styles.backButton}>
          <FontAwesome6 name="arrow-left" color={'#fff'} size={s(20)} style={styles.backIcon} />
        </Pressable>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            {props?.route?.params?.data?.title ? props?.route?.params?.data?.title : data?.title}
          </Text>
        </View>
        <View style={styles.actionsContainer}>
          <AntDesign
            name={isLiked ? 'like1' : 'like2'}
            color={isLiked ? 'red' : '#fff'}
            size={s(30)}
            style={styles.likeIcon}
            onPress={() => handleLike()}
          />
          <Text style={styles.likeCountText}>
            {likeCount ? likeCount : data?.likes ? data?.likes : props?.route?.params?.data?.likes}
          </Text>
          <FontAwesome6
            name="share"
            color={'#fff'}
            size={s(30)}
            style={styles.shareIcon}
            onPress={() =>
              handleShare(props?.route?.params?.data?.title, props?.route?.params?.data?.slug)
            }
          />
          <Text style={styles.shareText}>Share</Text>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${currentProgress}%` }]}></View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
