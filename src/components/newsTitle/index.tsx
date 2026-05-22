import { Text, Pressable, View, TouchableOpacity } from 'react-native';
import { useStyles } from './useStyles';
import TitleLogo from '@assets/icons/titleLogo.svg';
import { vs } from '@src/utils';

function NewsTitle({
  title,
  onPress,
  textColor,
  disabled,
  noMargin,
  moreText,
  onMorePress,
  showViewMore = false,
  titleAlign,
}: {
  title: string;
  onPress?: () => void;
  textColor?: string;
  disabled?: boolean;
  noMargin?: boolean;
  moreText?: string;
  onMorePress?: () => void;
  showViewMore?: boolean;
  titleAlign?: 'left' | 'right' | 'center';
}) {
  const styles = useStyles(noMargin, titleAlign);

  return (
    <View style={styles.container}>
      <Pressable onPress={onPress} style={styles.pressable} disabled={disabled}>
        <TitleLogo width={vs(18)} height={vs(18)} />
        <Text style={[styles.text, textColor ? { color: textColor } : null]}>{title}</Text>
      </Pressable>
      {showViewMore && (
        <TouchableOpacity activeOpacity={0.5} onPress={onMorePress}>
          <Text style={styles.moreText}>{moreText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export default NewsTitle;
