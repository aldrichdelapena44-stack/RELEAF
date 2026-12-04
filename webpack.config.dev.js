const { localFontPatterns, ReleafIconsPlugin } = require('./build/local-assets.cjs');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = merge(common, {
  mode: 'development',

  devtool: 'inline-source-map',

  plugins: [
    new ReleafIconsPlugin(),
    new HtmlWebpackPlugin({
      template: './index.html',
    }),

    new CopyPlugin({
      patterns: [
        ...localFontPatterns(),
        { from: 'img', to: 'img' },
        { from: 'css', to: 'css' },
        {
          from: 'js/vendor',
          to: 'js/vendor',
          noErrorOnMissing: true
        },

        { from: 'icon.svg', to: 'icon.svg' },
        { from: 'favicon.ico', to: 'favicon.ico' },
        { from: 'icon.png', to: 'icon.png' },
        { from: 'robots.txt', to: 'robots.txt' },
        { from: '404.html', to: '404.html' },
        { from: 'site.webmanifest', to: 'site.webmanifest' },
      ]
    })
  ],

  devServer: {
    hot: true,
    open: true,
    static: false,
    historyApiFallback: true
  }
});
