import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuthPromptStyles } from './useStyles';

interface AuthPromptProps {
  promptText: string;
  actionText: string;
  onActionPress: () => void;
}

export const AuthPrompt: React.FC<AuthPromptProps> = ({
  promptText,
  actionText,
  onActionPress,
}) => {
  const styles = useAuthPromptStyles();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{promptText}</Text>
      <TouchableOpacity activeOpacity={0.7} onPress={onActionPress}>
        <Text style={styles.linkText}>{actionText}</Text>
      </TouchableOpacity>
    </View>
  );
};
