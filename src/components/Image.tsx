import { useState } from 'react';
import {
  Image,
  ImageBackground,
  ImageBackgroundProps,
  ImageProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Config from 'react-native-config';

const placeholder = require('@assets/imgs/placeholderText.jpg');
const avatarImage = require('@assets/imgs/avatar.png');

type ImageComponentProps = ImageProps &
  ImageBackgroundProps & {
    source: { uri: string };
    style: StyleProp<ViewStyle>;
    isBackground?: boolean;
    children?: React.ReactNode;
    useDefaultAvatar?: boolean;
  };

const ImageComponent = ({
  source,
  style,
  isBackground,
  children,
  useDefaultAvatar,
  ...props
}: ImageComponentProps) => {
  const [imageUri, setImageUri] = useState<string | null>(source?.uri);

  const handleImageError = () => {
    setImageUri(null);
  };

  const resolveMediaUri = (uri: string) => {
    if (uri.startsWith('http')) return uri;

    if (uri.includes('/api/media')) {
      const filePart = uri.split('file/').at(1);
      if (filePart) {
        uri = decodeURIComponent(filePart);
      }
    }

    return `${Config.PUBLIC_IMG_STORE_URL}/${uri.replace('/media/', '')}`;
  };

  const cleanedSource = source?.uri
    ? { uri: resolveMediaUri(source.uri) }
    : useDefaultAvatar
    ? avatarImage
    : placeholder;

  if (isBackground) {
    return (
      <ImageBackground {...props} source={cleanedSource} style={style} onError={handleImageError}>
        {children}
      </ImageBackground>
    );
  }

  return <Image {...props} source={cleanedSource} style={style} onError={handleImageError} />;
};

export default ImageComponent;
