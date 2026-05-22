import { View, Text, TouchableOpacity, Pressable } from 'react-native';
import AwsomeIcon from 'react-native-vector-icons/FontAwesome';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils/theme';
import { vs } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import ImageComponent from '@src/components/Image';
import { useStyles } from './useStyles';
import { TFunction } from 'i18next';
import { imageUriSelector } from '@src/utils/imageUriSelector';

interface PhotoStoryItemProps {
  item: any;
  index: number;
  totalCount: number;
  onPress: () => void;
  onPhotographerPress: (id: string) => void;
  t: TFunction<'translation', undefined>;
}

const PhotoStoryItem = ({
  item,
  index,
  totalCount,
  onPress,
  onPhotographerPress,
  t,
}: PhotoStoryItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imgContainer}>
        <View>
          <ImageComponent
            source={{ uri: imageUriSelector(item?.media) }}
            resizeMode="cover"
            style={styles.img}
          />
          <View style={styles.photoNumber}>
            <AwsomeIcon name="camera" size={vs(18)} color="white" />
            <Text style={styles.numText}>
              {index + 1}/{totalCount}
            </Text>
          </View>
        </View>
        <Text style={{ ...styles.caption, color: colors.summary }}>{item?.caption}</Text>
        {item?.showPhotographerInfo && item?.photographer && (
          <View style={styles.photographerInfo}>
            <Text style={{ color: colors.category }}>{t('PHOTO')} :</Text>
            <Pressable
              style={styles.photographerSublock}
              onPress={() => onPhotographerPress(item?.photographer?._id)}
            >
              <ImageComponent
                source={{ uri: item?.photographer?.profilePicture?.filename }}
                style={styles.profileImg}
              />
              <Text style={{ color: colors.category, fontFamily: FONT_FAMILY.INTER_BOLD }}>
                {item?.photographer?.fullName}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default PhotoStoryItem;
