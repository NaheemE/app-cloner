import React, { useState, useEffect } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useAppSelector } from '@src/slice/store';
import { useFullSizeSkeletonStyles } from './useStyles';
export default function FullSizeSkeleton() {
  const styles = useFullSizeSkeletonStyles();
  const [fadeAnim] = useState(new Animated.Value(0.3));
  const { isDarkMode } = useAppSelector((state) => state.theme);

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

  const renderSkeletonLoader = (key) => (
    <Animated.View
      key={key}
      style={[
        styles.cardContainer,
        { opacity: fadeAnim, backgroundColor: isDarkMode ? '#2F2F2F' : '#ffffff' },
      ]}
    >
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonTextContainer}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonCategory} />
        <View style={styles.skeletonSummary} />
        <View style={styles.skeletonTime} />
      </View>
    </Animated.View>
  );

  useEffect(() => {
    startSkeletonAnimation();
  }, []);

  return <>{Array.from({ length: 3 }).map((_, index) => renderSkeletonLoader(index))}</>;
}
