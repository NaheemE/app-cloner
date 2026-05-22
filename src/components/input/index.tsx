import React, { memo } from 'react';
import { View, TextInput, Image, TextInputProps } from 'react-native';
import { useStyles } from './useStyles';

interface imgIF {
  uri: string;
}

interface inputIF {
  image: imgIF;
  onChangeText: (t: string) => void;
  onPressIn?: (t: any) => void;
  value: string;
}

function Input({ image, onChangeText, onPressIn, value, ...props }: inputIF & TextInputProps) {
  const styles = useStyles();
  return (
    <View>
      <TextInput
        {...props}
        value={value}
        onPressIn={onPressIn}
        style={styles.textInput}
        onChangeText={onChangeText}
      />
      <Image source={image} resizeMode="contain" style={styles.image} />
    </View>
  );
}

export default memo(Input);
