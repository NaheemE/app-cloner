import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { FONT_FAMILY } from '@src/constants';
import { useProfileOptionsMenuStyles } from './useStyles';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';

interface ProfileOption {
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}

interface ProfileOptionsMenuProps {
  options: ProfileOption[];
  selectedOption?: string;
}

export const ProfileOptionsMenu: React.FC<ProfileOptionsMenuProps> = ({
  options,
  selectedOption,
}) => {
  const styles = useProfileOptionsMenuStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isSelected = selectedOption === option.label;
        return (
          <React.Fragment key={`${option.label}-${index}`}>
            <TouchableOpacity
              style={[styles.optionRow, isSelected && { backgroundColor: colors.subCategory }]}
              onPress={option.onPress}
            >
              <View style={styles.iconContainer}>{option.icon}</View>
              <Text
                style={[
                  styles.optionText,
                  {
                    color: colors.text,
                    fontFamily:
                      selectedOption === option.label
                        ? FONT_FAMILY.INTER_BOLD
                        : FONT_FAMILY.INTER_MEDIUM,
                  },
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
            {index < options.length - 1 && <View style={styles.divider} />}
          </React.Fragment>
        );
      })}
    </View>
  );
};
