import { View, Image, Text, TouchableOpacity } from 'react-native';
import { useProfileImageSectionStyles } from './useStyles';
const profilePlaceHolder = require('@assets/imgs/avatar.png');

interface ProfileImageSectionProps {
  profilePic?: string | null;
  onChangePress: () => void;
  onRemovePress: () => void;
}

export const ProfileImageSection = ({
  profilePic,
  onChangePress,
  onRemovePress,
}: ProfileImageSectionProps) => {
  const styles = useProfileImageSectionStyles();
  return (
    <View style={styles.container}>
      <Image
        source={profilePic?.length > 0 ? { uri: profilePic } : profilePlaceHolder}
        style={styles.profileImage}
      />
      <View style={styles.infoContainer}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity activeOpacity={0.7} onPress={onChangePress} style={styles.changeButton}>
            <Text style={styles.changeButtonText}>Change Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.7} onPress={onRemovePress} style={styles.removeButton}>
            <Text style={styles.removeButtonText}>Remove</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.helperText}>
          Please upload a file (JPG, JPEG, or PNG) less than 1 MB
        </Text>
      </View>
    </View>
  );
};
