export const extractVideoId = (url: string) => {
  try {
    // Remove trailing slashes and trim whitespace
    const cleanUrl = url.trim().replace(/\/$/, '');
    // console.log('Clean URL:', cleanUrl);

    // Handle youtu.be format
    if (cleanUrl.includes('youtu.be/')) {
      const match = cleanUrl.match(/youtu\.be\/([^?#]+)/);
      const videoId = match?.[1];
      // console.log('youtu.be format - videoId:', videoId);
      if (videoId) {
        return videoId;
      }
    }

    // Handle youtube.com format
    if (cleanUrl.includes('youtube.com')) {
      // Check for v= parameter
      const vMatch = cleanUrl.match(/[?&]v=([^&#]+)/);
      if (vMatch) {
        // console.log('youtube.com format - v parameter:', vMatch[1]);
        return vMatch[1];
      }

      // Handle /v/{videoId} format
      const pathMatch = cleanUrl.match(/youtube\.com\/v\/([^?#]+)/);
      if (pathMatch) {
        // console.log('youtube.com format - pathname match:', pathMatch[1]);
        return pathMatch[1];
      }
    }

    return null; // Not a valid YouTube URL
  } catch (error) {
    console.error('Error parsing YouTube URL:', url);
    return null;
  }
};
