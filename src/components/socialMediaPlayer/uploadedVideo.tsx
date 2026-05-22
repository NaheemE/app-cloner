import React, { useState, useImperativeHandle, forwardRef, useCallback } from 'react';
import { View, TouchableOpacity, Image, Platform } from 'react-native';
import Video from 'react-native-video';
import Config from 'react-native-config';
import { useFocusEffect } from '@react-navigation/native';
import { useUploadedVideoStyles } from './useStyles';

const UploadedVideo = forwardRef(({ url, onPlay }: { url: string; onPlay: () => void }, ref) => {
  const [paused, setPaused] = useState(true);
  const styles = useUploadedVideoStyles();

  useImperativeHandle(ref, () => ({
    play: () => setPaused(false),
    pause: () => setPaused(true),
  }));

  const handlePlayPause = () => {
    if (paused) {
      onPlay(); // Notify parent to pause other videos
    }
    setPaused(!paused);
  };

  useFocusEffect(
    useCallback(() => {
      return () => setPaused(true);
    }, []),
  );

  return (
    <View>
      <Video
        source={{
          uri: `${Config.PUBLIC_IMG_STORE_URL}/${url?.replace('/media/', '')}`,
        }}
        style={styles.videoContainer}
        controls={true}
        controlsStyles={{
          hidePosition: false,
          hideNext: true,
          hidePrevious: true,
          hideNotificationBarOnFullScreenMode: false,
        }}
        resizeMode="contain"
        paused={paused}
        bufferConfig={
          Platform.OS === 'ios'
            ? {
                minBufferMs: 500,
                maxBufferMs: 2000,
                bufferForPlaybackMs: 500,
                bufferForPlaybackAfterRebufferMs: 1000,
              }
            : {}
        }
        onBuffer={(e) => {
          console.log('e', e);
        }}
        onError={(e) => {
          console.info('video error: ', e);
        }}
      />
      {paused ? (
        <TouchableOpacity onPress={handlePlayPause} style={styles.controlContainer}>
          <Image source={require('../../assets/imgs/play.png')} style={styles.playImg} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
});

export default UploadedVideo;
