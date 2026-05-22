import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useLanguageModalStyles';

interface LanguageOptionProps {
  lang: {
    code: string;
    label: string;
    nativeLabel: string;
  };
  isSelected: boolean;
  isLastItem: boolean;
  isDarkMode: boolean;
  onSelect: (code: string) => void;
}

export const LanguageOption = ({
  lang,
  isSelected,
  isLastItem,
  isDarkMode,
  onSelect,
}: LanguageOptionProps) => {
  const { colors } = useTheme() as CustomTheme;
  const styles = useStyles();

  const getBackgroundColor = () => {
    if (isDarkMode) {
      return isSelected ? '#2C2C2E' : 'transparent';
    }
    return isSelected ? '#F5F5F5' : 'transparent';
  };

  const getBorderBottomWidth = () => {
    return isLastItem ? 0 : 1;
  };

  const getBorderBottomColor = () => {
    return isDarkMode ? '#2C2C2E' : '#F0F0F0';
  };

  const getNativeTextColor = () => {
    return isDarkMode ? '#A1A1A1' : '#666666';
  };

  return (
    <TouchableOpacity
      key={lang.code}
      style={[
        styles.optionButton,
        isSelected && styles.selectedOption,
        {
          backgroundColor: getBackgroundColor(),
          borderBottomWidth: getBorderBottomWidth(),
          borderBottomColor: getBorderBottomColor(),
        },
      ]}
      onPress={() => onSelect(lang.code)}
      activeOpacity={0.7}
    >
      <View style={styles.labelContainer}>
        <Text style={[styles.optionText, { color: colors.text }]}>{lang.label}</Text>
        <Text style={[styles.nativeText, { color: getNativeTextColor() }]}>{lang.nativeLabel}</Text>
      </View>

      <View style={[styles.radioOuter, { borderColor: isSelected ? colors.primary : '#C4C4C4' }]}>
        {isSelected && <View style={[styles.radioInner, { backgroundColor: colors.primary }]} />}
      </View>
    </TouchableOpacity>
  );
};
