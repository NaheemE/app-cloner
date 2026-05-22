import React from 'react';
import { Pressable, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop, G, SvgUri } from 'react-native-svg';
import Config from 'react-native-config';
import { s } from '@src/utils/scale';
import { useStyles } from './useStyles';

interface CategoryCircleProps {
  category: any;
  onPress: () => void;
}

export const CategoryCircle = ({ category, onPress }: CategoryCircleProps) => {
  const styles = useStyles();

  return (
    <Pressable style={styles.categoryContainer} onPress={onPress}>
      <Svg height="100" width="100" viewBox="0 0 120 120">
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#FF00FF" />
            <Stop offset="100%" stopColor="#00E0FF" />
          </LinearGradient>
        </Defs>
        <Circle
          cx="60"
          cy="60"
          r="50"
          stroke="url(#grad)"
          strokeWidth="2"
          strokeDasharray="240 80"
          strokeDashoffset="240"
          fill="transparent"
        />
        <Circle cx="60" cy="60" r="45" fill="#fff9d6" />
        <G transform="translate(40, 40)">
          <SvgUri
            width={s(40)}
            height={s(40)}
            uri={`${Config.PUBLIC_IMG_STORE_URL}${category?.image?.url?.replace('/media/', '/')}`}
          />
        </G>
      </Svg>

      <Text style={styles.categoryText}>{category?.name}</Text>
    </Pressable>
  );
};
