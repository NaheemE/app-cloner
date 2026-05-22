import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@react-navigation/native';
import Config from 'react-native-config';
import moment from 'moment';
import { Photo } from '@src/types/photoStory';
import { CustomTheme } from '@src/utils/theme';
import { useStyles } from './useStyles';

interface PhotoItemProps {
  item: Photo;
  index: number;
  onPress: (index: number) => void;
}

export const PhotoItem = ({ item, index, onPress }: PhotoItemProps) => {
  const styles = useStyles();
  const { colors } = useTheme() as CustomTheme;

  return (
    <TouchableOpacity
      key={index}
      onPress={() => onPress(index)}
      activeOpacity={0.9}
      style={styles.photoItemContainer}
    >
      <View style={styles.imgContainer}>
        <Image
          source={{
            uri: `${Config.PUBLIC_IMG_STORE_URL}/${item?.media?.filename}`,
          }}
          resizeMode="cover"
          style={styles.img}
        />
        <View style={styles.verticalTxtContainer}>
          <Text style={styles.verticalText}>{moment(item?.date).format('MMMM DD')}</Text>
        </View>
        <Text style={{ ...styles.caption, color: colors.text }}>{item?.caption}</Text>
      </View>
    </TouchableOpacity>
  );
};
