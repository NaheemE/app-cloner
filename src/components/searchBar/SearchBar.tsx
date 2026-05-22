import React from 'react';
import { View, TextInput, Text, TextInputProps, TouchableOpacity } from 'react-native';
import { SearchIcon } from '@assets/index';
import { vs } from '@utils/index';
import { useStyles } from './useStyles';

interface SearchBarProps extends TextInputProps {
  onSearch?: () => void;
}

export const SearchBar = ({ onSearch, style, ...textInputProps }: SearchBarProps) => {
  const { styles, iconColor } = useStyles();

  return (
    <View style={styles.container}>
      <SearchIcon height={vs(20)} width={vs(20)} color={iconColor} />
      <TextInput {...textInputProps} style={[styles.input, style]} placeholderTextColor="#9EA5B1" />
      <TouchableOpacity activeOpacity={0.7} onPress={onSearch} style={styles.searchButton}>
        <Text style={styles.searchButtonText}>search</Text>
      </TouchableOpacity>
    </View>
  );
};
