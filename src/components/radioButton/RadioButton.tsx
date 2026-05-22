import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { vs } from '@src/utils';
import { useStyles } from './useStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';

type SquareRadioButtonProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export const SquareRadioButton: React.FC<SquareRadioButtonProps> = ({
  label,
  selected,
  onPress,
}) => {
  const styles = useStyles();
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.container} onPress={onPress}>
      <View style={[styles.square, selected && styles.selectedSquare]}>
        {selected && <Ionicons name="checkmark" size={vs(10)} color="white" />}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};
