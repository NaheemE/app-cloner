module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@src': './src',
          '@assets': './src/assets',
          '@components': './src/components',
          '@config': './src/config',
          '@constants': './src/constants',
          '@data': './src/data',
          '@graphql': './src/graphql',
          '@graphql2': './src/graphql2',
          '@hooks': './src/hooks',
          '@navigation': './src/navigation',
          '@pages': './src/pages',
          '@services': './src/services',
          '@slice': './src/slice',
          '@type': './src/type',
          '@types': './src/types',
          '@utils': './src/utils',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};
