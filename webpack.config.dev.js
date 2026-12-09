const path = require('path');
const { merge } = require('webpack-merge');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');

const baseConfig = require('./webpack.config.base');
const serverConfig = require('./backend/config.json');

module.exports = merge(baseConfig, {
  devtool: 'eval-source-map',
  entry: {
    app: path.resolve(__dirname, 'frontend/src/index.tsx'),
  },
  output: {
    path: path.resolve(__dirname, 'frontend/dist/dev'),
    publicPath: '/',
    filename: '[name].bundle.js',
    chunkFilename: '[name].chunk.js',
    clean: true,
  },
  devServer: {
    host: '0.0.0.0',
    port: 3000,
    hot: true,
    historyApiFallback: true,
    proxy: [
      {
        context: ['/api'],
        target: `http://localhost:${process.env.PORT || serverConfig.http_port}`,
      },
    ],
  },
  plugins: [
    new ReactRefreshWebpackPlugin(),
  ],
});
