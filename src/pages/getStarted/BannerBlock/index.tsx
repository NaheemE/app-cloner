import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import ImageComponent from '@src/components/Image';
import { useStyles } from './useStyles';
import { useBannerBlock } from './useBannerBlock';

const BannerBlock = ({ block }: { block: any }) => {
  const { imageData, handleInAppBrowser, calculatedHeight } = useBannerBlock({ block });
  const styles = useStyles();

  if (!imageData) {
    return null;
  }

  return (
    <View style={styles.container}>
      {block?.link ? (
        <TouchableOpacity activeOpacity={0.7} onPress={handleInAppBrowser}>
          <ImageComponent
            source={{ uri: imageData?.sizes?.hd?.filename }}
            style={{ ...styles.image, height: calculatedHeight }}
          />
        </TouchableOpacity>
      ) : (
        <ImageComponent
          source={{ uri: imageData?.sizes?.hd?.filename }}
          style={{ ...styles.image, height: calculatedHeight }}
        />
      )}
    </View>
  );
};

export default BannerBlock;
