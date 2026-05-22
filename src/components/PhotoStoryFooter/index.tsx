import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AwsomeIcon from 'react-native-vector-icons/FontAwesome';
import Awesome6Icon from 'react-native-vector-icons/FontAwesome6';
import { vs } from '@src/utils/scale';
import { useStyles } from './useStyles';
import { useNavigationMode } from 'react-native-navigation-mode';
import { isIOS } from '@src/utils';

interface PhotoStoryFooterProps {
  caption: string;
  showPhotographerInfo: boolean;
  photographerName?: string;
  onPhotographerPress: () => void;
  onShareFacebook: () => void;
  onShareTwitter: () => void;
  onShareWhatsApp: () => void;
  onShareLinkedIn: () => void;
}

const PhotoStoryFooter = ({
  caption,
  showPhotographerInfo,
  photographerName,
  onPhotographerPress,
  onShareFacebook,
  onShareTwitter,
  onShareWhatsApp,
  onShareLinkedIn,
}: PhotoStoryFooterProps) => {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { navigationMode } = useNavigationMode();

  const bottomPadding = () => {
    if (isIOS) return insets.bottom;
    else return navigationMode?.navigationBarHeight * 1.5;
  };

  return (
    <View style={{ ...styles.footer, paddingBottom: bottomPadding() }}>
      <Text style={styles.title}>{caption}</Text>
      <View style={{ flexDirection: 'row' }}>
        <Text style={styles.title}>{showPhotographerInfo && photographerName && ' ഫോട്ടോ :'}</Text>
        <Text
          style={{ ...styles.title, textDecorationLine: 'underline' }}
          onPress={onPhotographerPress}
        >
          {showPhotographerInfo && photographerName && photographerName}
        </Text>
      </View>
      <View style={styles.shareBtnContainer}>
        <Pressable
          style={{ ...styles.iconContainer, backgroundColor: '#1877F2' }}
          onPress={onShareFacebook}
        >
          <AwsomeIcon name="facebook" size={vs(18)} color="white" />
        </Pressable>
        <Pressable style={[styles.iconContainer, styles.xStyle]} onPress={onShareTwitter}>
          <Awesome6Icon name="x-twitter" size={vs(18)} color="white" />
        </Pressable>
        <Pressable
          style={{ ...styles.iconContainer, backgroundColor: '#25D366' }}
          onPress={onShareWhatsApp}
        >
          <AwsomeIcon name="whatsapp" size={vs(18)} color="white" />
        </Pressable>
        <Pressable
          style={{ ...styles.iconContainer, backgroundColor: '#0072B1' }}
          onPress={onShareLinkedIn}
        >
          <AwsomeIcon name="linkedin" size={vs(18)} color="white" />
        </Pressable>
      </View>
    </View>
  );
};

export default PhotoStoryFooter;
