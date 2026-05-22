import React from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import YouTube from 'react-native-youtube-iframe';
import { useEmbedStyles } from './useStyles';

const Embed = ({ node }: any) => {
  // console.log("----================----",node);
  const styles = useEmbedStyles();

  const renderEmbed = () => {
    switch (node?.platform) {
      case 'youtube':
        return (
          <YouTube
            videoId={getYouTubeVideoId(node.url)} // A function to extract video ID from the URL
            height={325}
            play={false}
            onChangeState={(event: any) => console.log(event)}
          />
        );
      case 'instagram':
      case 'facebook':
      case 'twitter':
        return (
          <WebView
            source={{ uri: node.url }}
            style={styles.webView} // Limit the height to show only the embed frame
            scrollEnabled={false} // Adjust dimensions
          />
        );
      default:
        return null;
    }
  };

  return <View style={styles.container}>{renderEmbed()}</View>;
};

// Utility function to extract YouTube Video ID from a URL
const getYouTubeVideoId = (url: string) => {
  let videoId = null;

  // Check for regular YouTube URL (https://www.youtube.com/watch?v=VIDEO_ID)
  const standardRegex = /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/;

  // Check for shortened YouTube URL (https://youtu.be/VIDEO_ID)
  const shortRegex = /(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]+)/;

  const standardMatch = url.match(standardRegex);
  const shortMatch = url.match(shortRegex);

  if (standardMatch) {
    videoId = standardMatch[1]; // Get the video ID from the full URL
  } else if (shortMatch) {
    videoId = shortMatch[1]; // Get the video ID from the shortened URL
  }

  return videoId;
};
export default Embed;
