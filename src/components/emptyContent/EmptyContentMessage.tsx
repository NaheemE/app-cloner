import React from 'react';
import { View, Text, TextStyle, ViewStyle } from 'react-native';
import { useStyles } from './useStyles';

interface EmptyContentMessageProps {
  message?: string;
  titleStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

const EmptyContentMessage: React.FC<EmptyContentMessageProps> = ({
  message = 'No articles found',
  titleStyle,
  containerStyle,
}) => {
  const styles = useStyles();
  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.message, titleStyle]}>{message}</Text>
    </View>
  );
};

export default React.memo(EmptyContentMessage);
