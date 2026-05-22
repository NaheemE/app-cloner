import { HorizontalNewsCarouselBlockType } from '@src/types';
import { Text, View } from 'react-native';
import { useStyles } from '../useStyles';
import { useVideo } from './useVideo';

interface HorizontalNewsCarouselBlockProps {
  block: HorizontalNewsCarouselBlockType;
  pageSlug: string;
}

const VideoBlock = ({ block, pageSlug }) => {
  const styles = useStyles();
  const {} = useVideo(block, pageSlug);

  return (
    <View>
      <Text>VideoBlock</Text>
    </View>
  );
};

export default VideoBlock;
