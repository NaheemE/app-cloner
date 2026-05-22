import React, { useState, useEffect } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useHeaderSkeletonStyles } from './useStyles';

export default function HeaderSkeleton() {
  const styles = useHeaderSkeletonStyles();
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

  const renderTabSkeleton = () => (
    <View style={styles.tabContainer}>
      {Array.from({ length: 5 }).map((_, index) => (
        <View key={index} style={styles.tabSkeleton} />
      ))}
    </View>
  );

  const renderButtonSkeleton = () => (
    <View style={styles.buttonContainer}>
      {Array.from({ length: 3 }).map((_, index) => (
        <Animated.View key={index} style={[styles.buttonSkeleton, { opacity: fadeAnim }]} />
      ))}
    </View>
  );

  return (
    <>
      {renderTabSkeleton()}
      {renderButtonSkeleton()}
    </>
  );
}
