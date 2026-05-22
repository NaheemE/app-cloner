import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import FontAwesome6Brands from 'react-native-vector-icons/FontAwesome6';
import { vs } from '@utils/scale';
import { useStyles } from './useStyles';

interface SocialMediaButtonsProps {
  isDarkMode: boolean;
  onInstagramMedia: () => void;
  onFacebookMedia: () => void;
  onTwitterMedia: () => void;
  onWhatsAppMedia: () => void;
  onYoutubeMedia: () => void;
}

interface SocialContainerProps {
  children: React.ReactNode;
  onPress: () => void;
  isDarkMode: boolean;
}

const SocialContainer = ({ children, onPress, isDarkMode }: SocialContainerProps) => {
  const { styles } = useStyles(isDarkMode);
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.socialIconContainer}>
      {children}
    </TouchableOpacity>
  );
};

const SocialMediaButtons: React.FC<SocialMediaButtonsProps> = ({
  isDarkMode,
  onInstagramMedia,
  onFacebookMedia,
  onTwitterMedia,
  onWhatsAppMedia,
  onYoutubeMedia,
}) => {
  const { styles, iconColor } = useStyles(isDarkMode);
  return (
    <View style={styles.socialLinks}>
      <SocialContainer isDarkMode={isDarkMode} onPress={onInstagramMedia}>
        <FontAwesome6Brands name="instagram" size={vs(16)} color={iconColor} />
      </SocialContainer>
      <SocialContainer isDarkMode={isDarkMode} onPress={onFacebookMedia}>
        <FontAwesome6Brands name="facebook-f" size={vs(16)} color={iconColor} />
      </SocialContainer>

      <SocialContainer isDarkMode={isDarkMode} onPress={onTwitterMedia}>
        <FontAwesome6Brands name="x-twitter" size={vs(16)} color={iconColor} />
      </SocialContainer>

      <SocialContainer isDarkMode={isDarkMode} onPress={onWhatsAppMedia}>
        <FontAwesome6Brands name="whatsapp" size={vs(18)} color={iconColor} />
      </SocialContainer>
      <SocialContainer isDarkMode={isDarkMode} onPress={onYoutubeMedia}>
        <FontAwesome6Brands name="youtube" size={vs(16)} color={iconColor} />
      </SocialContainer>
    </View>
  );
};

export default SocialMediaButtons;
