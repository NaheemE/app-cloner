declare module 'react-native-vector-icons/FontAwesome';
declare module 'redux-persist/es/persistReducer';
declare module 'redux-persist/lib/storage';
declare module 'redux-persist/es/persistStore';
declare module 'redux-persist/integration/react';
declare module 'debounce';
declare module 'lodash';
declare module 'react-native-svg-uri';

declare module '*.svg' {
  import React from 'react';
  import { SvgProps } from 'react-native-svg';
  const content: React.FC<SvgProps>;
  export default content;
}
