import { View, Text, useWindowDimensions } from 'react-native';
import { vs } from '@src/utils/scale';
import { cleanText } from '../utils/textFormatting';
import { ImageComponent } from '@src/components';

interface RenderImageProps {
  node: any;
  liveUpdates?: boolean;
  styles: any;
  colors: any;
}

export const RenderImage = ({ node, liveUpdates, styles, colors }: RenderImageProps) => {
  const aspectRatio = (node?.width || 16) / (node?.height || 9);

  return (
    <View style={[styles.container, { maxWidth: vs(390), marginTop: vs(5) }]}>
      {node?.caption && node?.captionPosition === 'top' && (
        <Text style={[styles.caption, styles.captionTop]}>{node?.caption}</Text>
      )}
      <View style={[styles.imageContainer, { aspectRatio, width: liveUpdates ? '85%' : '90%' }]}>
        <ImageComponent
          source={{ uri: node?.src }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={node?.altText || ''}
        />
      </View>

      {node?.caption && node?.captionPosition === 'bottom' && (
        <Text style={[styles.caption, styles.captionBottom, { marginTop: vs(10) }]}>
          {cleanText(node?.caption)}
          {'\n'}
        </Text>
      )}
    </View>
  );
};

interface RenderInlineImageProps {
  node: any;
  styles: any;
}

export const RenderInlineImage = ({ node, styles }: RenderInlineImageProps) => {
  const { width: WIDTH } = useWindowDimensions();

  return (
    <View style={{ width: WIDTH }}>
      <ImageComponent source={{ uri: node.src }} resizeMode="cover" style={styles.inlineImage} />
      {node?.showCaption && <Text style={styles.caption}>{node?.caption}</Text>}
    </View>
  );
};
