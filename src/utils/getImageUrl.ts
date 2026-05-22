import Config from 'react-native-config';

export const getImageUrl = (url: string) => {
  if (!url) return '';
  if (url?.includes('/media')) {
    return Config.PUBLIC_IMG_STORE_URL + '/' + url?.split('/')[2];
  }
  return Config.PUBLIC_IMG_STORE_URL + '/' + url;
};
