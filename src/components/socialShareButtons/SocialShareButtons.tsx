import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import FontAwesome6Brands from 'react-native-vector-icons/FontAwesome6';
import Entypo from 'react-native-vector-icons/Entypo';
import { useStyles } from './useStyles';

interface SocialShareButtonsProps {
  isDarkMode: boolean;
  onFacebookShare: () => void;
  onTwitterShare: () => void;
  onWhatsAppShare: () => void;
  onMoreShare: () => void;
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

const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({
  isDarkMode,
  onFacebookShare,
  onTwitterShare,
  onWhatsAppShare,
  onMoreShare,
}) => {
  const { styles, iconColor, dotsColor } = useStyles(isDarkMode);
  return (
    <View style={styles.socialLinks}>
      <SocialContainer isDarkMode={isDarkMode} onPress={onFacebookShare}>
        <FontAwesome6Brands name="facebook-f" size={18} color={iconColor} />
      </SocialContainer>

      <SocialContainer isDarkMode={isDarkMode} onPress={onTwitterShare}>
        <FontAwesome6Brands name="x-twitter" size={18} color={iconColor} />
      </SocialContainer>

      <SocialContainer isDarkMode={isDarkMode} onPress={onWhatsAppShare}>
        <FontAwesome6Brands name="whatsapp" size={20} color={iconColor} />
      </SocialContainer>

      <Entypo onPress={onMoreShare} name="dots-three-vertical" size={22} color={dotsColor} />
    </View>
  );
};

export default SocialShareButtons;
