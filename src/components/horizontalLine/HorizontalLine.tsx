import React from 'react';
import { View } from 'react-native';
import { useStyles } from './useStyles';

interface HorizontalLineProps {}

const HorizontalLine: React.FC<HorizontalLineProps> = () => {
  const styles = useStyles();
  return <View style={styles.hLine} />;
};

export default HorizontalLine;
