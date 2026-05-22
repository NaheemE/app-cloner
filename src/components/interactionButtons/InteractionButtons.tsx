import { View, Text, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { vs } from '@src/utils/scale';
import { useAppSelector } from '@src/slice/store';
import { useStyles } from './useStyles';
import { useTranslation } from 'react-i18next';

interface InteractionButtonsProps {
  isBookmarked: boolean;
  isLiked: boolean;
  likeCount: number;
  articleLikes?: number;
  quotesLikes?: number;
  onBookmarkPress: () => void;
  onLikePress: () => void;
}

const InteractionButtons: React.FC<InteractionButtonsProps> = ({
  isBookmarked,
  isLiked,
  likeCount,
  articleLikes,
  quotesLikes,
  onBookmarkPress,
  onLikePress,
}) => {
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const styles = useStyles(isDarkMode);
  const { t } = useTranslation();

  const getBookmarkColor = () => {
    if (isBookmarked) {
      return '#FFBC22';
    }
    return isDarkMode ? '#fff' : '#66676B';
  };

  return (
    <View style={styles.interactionContainer}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onBookmarkPress}
        hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
        style={styles.bookmark}
      >
        <Ionicons
          name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
          size={vs(18)}
          color={getBookmarkColor()}
        />
        <Text style={[styles.bookmarkText, { color: getBookmarkColor() }]}>{t('BOOKMARK')}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.likes}
        activeOpacity={0.8}
        hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
        onPress={onLikePress}
      >
        <AntDesign
          name={isLiked ? 'like1' : 'like2'}
          size={vs(18)}
          color={isDarkMode ? '#fff' : '#66676B'}
        />
        <Text style={styles.likesText}>
          {likeCount || articleLikes || quotesLikes || 0} {t('LIKES')}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default InteractionButtons;
