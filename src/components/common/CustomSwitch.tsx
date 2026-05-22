import React from 'react';
import { Switch, SwitchProps } from 'react-native';

interface CustomSwitchProps extends SwitchProps {
  activeColor?: string;
  inactiveColor?: string;
  thumbColor?: string;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  activeColor = '#4CD964', // Default iOS green
  inactiveColor = '#E5E5EA', // Default iOS grey
  thumbColor = '#FFFFFF',
  ...props
}) => {
  return (
    <Switch
      trackColor={{ false: inactiveColor, true: activeColor }}
      thumbColor={thumbColor}
      ios_backgroundColor={inactiveColor}
      onValueChange={onValueChange}
      value={value}
      {...props}
    />
  );
};
