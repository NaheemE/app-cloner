import { View, Text, Image } from 'react-native';
import Config from 'react-native-config';
import { useAppSelector } from '@src/slice/store';
import { useStyles } from './useStyles';

const placeholder = require('@src/assets/imgs/placeholderText.jpg');

const NameCard = ({ reporterName, profileImage }: any) => {
  const { isDarkMode } = useAppSelector((state) => state.theme);
  const styles = useStyles();

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#252525' : '#F5F5F5' }]}>
      <Image
        source={
          profileImage
            ? { uri: `${Config.PUBLIC_IMG_STORE_URL}/${profileImage?.replace('/media/', '')}` }
            : placeholder
        }
        style={styles.img}
      />
      <Text style={styles.nameTitle}>{reporterName}</Text>
    </View>
  );
};

export default NameCard;
