import { useTranslation } from 'react-i18next';
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/AntDesign';
import { vs } from '@src/utils/scale';
import { useStyles } from './useStyles';
interface PhotoStoryHeaderProps {
  title: string;
  showHeader: boolean;
  onClose: () => void;
  onMorePhotos: () => void;
  onToggleHeader: () => void;
}
const PhotoStoryHeader = ({
  title,
  showHeader,
  onClose,
  onMorePhotos,
  onToggleHeader,
}: PhotoStoryHeaderProps) => {
  const { t } = useTranslation();
  const styles = useStyles();
  return (
    <LinearGradient
      style={styles.topHeaderContainer}
      colors={['rgba(0, 0, 0, 0.8)', 'rgba(0, 0, 0, 0.2)']}
    >
      {showHeader && (
        <View style={styles.headerTop}>
          <Text style={styles.photographerName}>{title}</Text>
          <Icon name="close" size={vs(25)} color="white" onPress={onClose} />
        </View>
      )}
      <View style={styles.headerBottom}>
        <TouchableOpacity style={styles.morePhotos} onPress={onMorePhotos}>
          <Text style={styles.morePhotosText}>{t('MORE_PHOTOS')}</Text>
        </TouchableOpacity>
        <Text style={styles.hideShowBtn} onPress={onToggleHeader}>
          {showHeader ? 'Hide' : 'Show'}
        </Text>
      </View>
    </LinearGradient>
  );
};
export default PhotoStoryHeader;
