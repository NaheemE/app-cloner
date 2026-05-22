import { VideoGridBlockType } from '@src/types';
import { View } from 'react-native';
import { extractVideoId, vs } from '@src/utils';
import NewsTitle from '@src/components/newsTitle';
import YoutubePlayer from 'react-native-youtube-iframe';

const VideoGridBlock = ({ block }: { block: VideoGridBlockType }) => {
  return (
    <View style={{ marginVertical: vs(10), paddingHorizontal: vs(10) }}>
      <NewsTitle title={block?.title} />
      <View style={{ borderRadius: vs(10), overflow: 'hidden', marginBottom: vs(20) }}>
        <YoutubePlayer height={vs(200)} width={'100%'} videoId={extractVideoId(block?.link1)} />
      </View>
      <View style={{ borderRadius: vs(10), overflow: 'hidden' }}>
        <YoutubePlayer height={vs(200)} width={'100%'} videoId={extractVideoId(block?.link2)} />
      </View>
    </View>
  );
};

export default VideoGridBlock;
