import React, { useState, useEffect } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useDetailsSkeletonStyles } from './useStyles';

export default function DetailsSkeleton() {
  const styles = useDetailsSkeletonStyles();
  const [fadeAnim] = useState(new Animated.Value(0.3));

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
    <View style={styles.container}>
      <Animated.View style={[styles.titleSkeleton, { opacity: fadeAnim }]} />

      <View style={styles.categoryContainer}>
        <Animated.View style={[styles.categorySkeleton, { opacity: fadeAnim }]} />
        <Animated.View style={[styles.categorySkeleton, { opacity: fadeAnim }]} />
      </View>

      <Animated.View style={[styles.imageSkeleton, { opacity: fadeAnim }]} />

      <View style={styles.authorContainer}>
        <Animated.View style={[styles.authorImageSkeleton, { opacity: fadeAnim }]} />
        <View style={styles.authorTextContainer}>
          <Animated.View style={[styles.authorNameSkeleton, { opacity: fadeAnim }]} />
          <Animated.View style={[styles.publishDateSkeleton, { opacity: fadeAnim }]} />
        </View>
      </View>

      <View style={styles.textContainer}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Animated.View key={index} style={[styles.textSkeleton, { opacity: fadeAnim }]} />
        ))}
        <Animated.View style={[styles.imageSkeleton2, { opacity: fadeAnim }]} />
        {Array.from({ length: 10 }).map((_, index) => (
          <Animated.View key={index} style={[styles.textSkeleton, { opacity: fadeAnim }]} />
        ))}
      </View>
    </View>
  );
}
