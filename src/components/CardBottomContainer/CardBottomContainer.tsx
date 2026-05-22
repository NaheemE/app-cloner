import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { vs } from '@utils/scale';
import MoreIcon from '@assets/icons/moreIcon.svg';
import { useStyles } from './useStyles';
import { timeAgo } from '@src/utils';
import SocialShareDropDown from '../socialShareDropdown';
import { useTranslation } from 'react-i18next';

interface CardBottomContainerProps {
  readTime?: number;
  onShare?: () => void;
  onMore?: () => void;
  date?: Date | string;
  category?: string;
  article?: any;
  hideShare?: boolean;
}

export default function CardBottomContainer({
  readTime,
  onShare,
  onMore,
  date,
  category,
  article,
  hideShare = false,
}: CardBottomContainerProps) {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [show, setShow] = useState(false);
  const { t } = useTranslation();
  const styles = useStyles(category);

  const bottomText = () => {
    if (date) return `${timeAgo(date)}`;
    else if (readTime) return `${readTime} ${t('MIN_READ')}`;
    else if (category) return category?.toUpperCase();
    else return '';
  };

  const handlePress = (e: any) => {
    const { pageX, pageY } = e.nativeEvent;
    setPosition({ x: pageX, y: pageY });
    setShow(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.time}>{bottomText()}</Text>
      {!hideShare && (
        <View style={styles.iconContainer}>
          <Pressable onPress={handlePress} hitSlop={10}>
            <Ionicons name="share-social" size={vs(14)} color="#AEAEAE" />
          </Pressable>
          {/* <MoreIcon /> */}
        </View>
      )}
      <SocialShareDropDown show={show} setShow={setShow} position={position} article={article} />
    </View>
  );
}
