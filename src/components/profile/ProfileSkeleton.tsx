import React, { useEffect, useState } from 'react';
import { View, Animated, Easing } from 'react-native';
import { useProfileSkeletonStyles } from './useStyles';

export const ProfileSkeleton = () => {
  const styles = useProfileSkeletonStyles();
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

  const AnimatedBlock = ({ style }: { style: any }) => (
    <Animated.View
      style={[
        style,
        {
          opacity: fadeAnim,
          backgroundColor: '#E5E7EB', // Placeholder color, actual color handled in styles if needed or passed
        },
      ]}
    />
  );
  // Ideally, background color should come from theme or styles.
  // We can update useStyles to export colors or just use static for skeleton.
  // Or assuming styles.animatedBlock has background color.

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.headerContainer}>
          <AnimatedBlock style={styles.avatarSkeleton} />
          <View style={styles.userInfoSkeleton}>
            <AnimatedBlock style={[styles.textLineSkeleton, { width: '70%' }]} />
            <AnimatedBlock style={[styles.textLineSkeleton, { width: '80%' }]} />
          </View>
        </View>
        <View style={styles.optionsContainer}>
          {[1, 2, 3, 4].map((_, index) => (
            <AnimatedBlock key={index} style={styles.optionItemSkeleton} />
          ))}
        </View>
      </View>
      <View style={styles.detailsContainer}>
        {[1, 2, 3, 4, 5, 6].map((_, index) => (
          <View key={index} style={styles.inputGroupSkeleton}>
            <AnimatedBlock style={[styles.labelSkeleton, { width: '30%' }]} />
            <AnimatedBlock style={styles.inputSkeleton} />
          </View>
        ))}
        <AnimatedBlock style={styles.buttonSkeleton} />
      </View>
    </View>
  );
};
