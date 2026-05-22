import { Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import React from 'react';
import { useStyles } from './useStyles';

type CategoryBlockProps = {
  leftText: string;
  rightText?: string;
  onPressLeft?: () => void;
  onPressRight?: () => void;
  leftTextStyle?: StyleProp<TextStyle>;
  rightTextStyle?: StyleProp<TextStyle>;
  hideRightText?: boolean;
  seperatorStyle?: ViewStyle;
};

const CategoryBlock = ({
  leftText,
  rightText,
  onPressLeft,
  onPressRight,
  rightTextStyle,
  leftTextStyle,
  hideRightText,
  seperatorStyle,
}: CategoryBlockProps) => {
  const styles = useStyles();
  return (
    <View style={styles.categoryContainer}>
      <Pressable onPress={onPressLeft} style={{ flexShrink: 1 }}>
        <Text style={leftTextStyle}>{leftText}</Text>
      </Pressable>
      {!hideRightText && (
        <>
          <View style={seperatorStyle ?? styles.line} />
          <Pressable onPress={onPressRight} style={{ flexShrink: 1 }}>
            <Text style={rightTextStyle}>{rightText}</Text>
          </Pressable>
        </>
      )}
    </View>
  );
};

export default CategoryBlock;
