import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, StyleProp, ViewStyle } from 'react-native';
import { FONT_FAMILY } from '@constants/index';
import { useStyles } from './useStyles';

type PrimaryButtonProps = {
  isLoading: boolean;
  onPress: () => void;
  label: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  isLoading,
  onPress,
  label,
  containerStyle,
}) => {
  const styles = useStyles();
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[styles.btn, containerStyle]}
      onPress={onPress}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="white" size="small" />
      ) : (
        <Text style={styles.btnText}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};
