import React, { useRef, useState } from 'react';
import UploadedVideo from '@src/components/socialMediaPlayer/uploadedVideo';
import { SafeAreaView } from 'react-native-safe-area-context';
import { vs } from '@src/utils';

interface RenderVideoProps {
  src: string;
}

export const RenderVideo = ({ src }: RenderVideoProps) => {
  const [videos, setVideos] = useState<string[]>([]);
  const videoRefs = useRef<any[]>([]);

  React.useEffect(() => {
    if (src) {
      setVideos((prev) => [...prev, src]);
    }
  }, [src]);

  const handlePlayPause = (index: number) => {
    videoRefs.current.forEach((ref, i) => {
      if (i !== index && ref?.pause) {
        ref.pause();
      }
    });
  };

  return (
    <SafeAreaView style={{ marginTop: vs(10) }}>
      {videos.map((url, index) => (
        <UploadedVideo
          key={index}
          url={url}
          ref={(ref) => (videoRefs.current[index] = ref)}
          onPlay={() => handlePlayPause(index)}
        />
      ))}
    </SafeAreaView>
  );
};
