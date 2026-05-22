import React from 'react';
import { Text, View } from 'react-native';
import { useStyles } from './useStyles';

interface TitleTagProps {
  content: string;
}

export default function TitleTag({ content }: TitleTagProps) {
  const styles = useStyles();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{content}</Text>
    </View>
  );
}
