import React, { memo } from 'react';
import { View, Text, Pressable } from 'react-native';
import ImageComponent from '../Image';
import { vs } from '@src/utils/scale';
import { PlayBtnIcon } from '@src/assets';
import { useStyles } from './useStyles';

interface ShortsItemProps {
  videoUrl: string;
  title: string;
  onPress: () => void;
}

export const ShortsItem = memo(({ onPress, videoUrl, title }: ShortsItemProps) => {
  const styles = useStyles();
  return (
    <Pressable onPress={onPress} style={styles.newsBlock}>
      <ImageComponent source={{ uri: videoUrl }} style={styles.thumbnail} isBackground>
        <View style={styles.overlay}>
          <View style={styles.playIconContainer}>
            <PlayBtnIcon width={vs(18)} height={vs(18)} color="white" />
          </View>
          <Text style={styles.featuredTitle} numberOfLines={4}>
            {title}
          </Text>
        </View>
      </ImageComponent>
    </Pressable>
  );
});
