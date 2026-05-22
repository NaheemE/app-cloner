import React, { useState, useEffect } from 'react';
import { View, Animated, Easing } from 'react-native';
import { vs } from '@src/utils/scale'; // Importing the scaling utility
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useListSkeletonStyles } from './useStyles';

export default function ListSkeleton({ isSavedNews }: { isSavedNews?: boolean }) {
  const styles = useListSkeletonStyles();
  const [fadeAnim] = useState(new Animated.Value(0.3));
  const { colors } = useTheme() as CustomTheme;

  const startSkeletonAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  useEffect(() => {
    startSkeletonAnimation();
  }, []);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingHorizontal: isSavedNews ? 0 : vs(16) },
      ]}
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <View key={index} style={styles.skeletonItem}>
          <Animated.View style={[styles.imageSkeleton, { opacity: fadeAnim }]} />
          <View style={styles.textContainer}>
            <Animated.View style={[styles.titleSkeleton, { opacity: fadeAnim }]} />

            <View style={styles.subTextContainer}>
              <Animated.View style={[styles.timeSkeleton, { opacity: fadeAnim }]} />
              <Animated.View style={[styles.categorySkeleton, { opacity: fadeAnim }]} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}
