import { View, Image, Text } from 'react-native';
import { EmailIcon, UserIcon } from '@assets/index';
import { useProfileHeaderCardStyles } from './useStyles';
const profilePlaceHolder = require('@assets/imgs/avatar.png');

interface ProfileHeaderCardProps {
  profilePic?: string | null;
  fullName?: string;
  email?: string;
  backgroundColor?: string;
}

export const ProfileHeaderCard: React.FC<ProfileHeaderCardProps> = ({
  profilePic,
  fullName,
  email,
  backgroundColor = '#585858',
}) => {
  const { styles, colors } = useProfileHeaderCardStyles();
  return (
    <View style={[styles.headerContainer, { backgroundColor }]}>
      <Image
        source={profilePic?.length > 0 ? { uri: profilePic } : profilePlaceHolder}
        style={styles.profileImage}
      />
      <View style={styles.infoRow}>
        <UserIcon color={colors.nameColor} />
        <Text style={styles.name}>{fullName || 'User'}</Text>
      </View>
      <View style={styles.infoRow}>
        <EmailIcon color={colors.emailColor} />
        <Text style={styles.email}>{email || 'No email provided'}</Text>
      </View>
    </View>
  );
};
