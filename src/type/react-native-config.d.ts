declare module 'react-native-config' {
  export interface NativeConfig {
    PUBLIC_API_URL: string;
    PUBLIC_API_GRAPHQL_URL: string;
    PUBLIC_IMG_STORE_URL: string;
    PUBLIC_CLIENT_URL: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
