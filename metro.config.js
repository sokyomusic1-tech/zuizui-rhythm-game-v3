const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.blockList = [
  /node_modules\/react-native-css-interop\/\.cache\/.*/
];

config.watchFolders = [__dirname];

module.exports = config;
