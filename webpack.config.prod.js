const { localFontPatterns, ReleafIconsPlugin } = require('./build/local-assets.cjs');
const { ProductionReleasePlugin } = require('./build/production-release.cjs');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = merge(common, {
  mode: 'production',

  // Route-level dynamic imports keep the initial shell small while
  // ensuring every generated async chunk remains part of the release.
  optimization: {
    splitChunks: {
      chunks: 'all',
      minSize: 20000,
      maxInitialRequests: 4,
      maxAsyncRequests: 8,
      cacheGroups: {
        default: {
          minChunks: 2,
          priority: -20,
          reuseExistingChunk: true
        }
      }
    }
  },

  plugins: [
    new ReleafIconsPlugin(),
    new ProductionReleasePlugin(),
    new HtmlWebpackPlugin({
      template: './index.html',
    }),

    new CopyPlugin({
      patterns: [
        ...localFontPatterns(),
        { from: 'img', to: 'img' },
        { from: 'css', to: 'css' },
        { from: 'js/vendor', to: 'js/vendor' },

        { from: 'icon.svg', to: 'icon.svg' },
        { from: 'favicon.ico', to: 'favicon.ico' },
        { from: 'icon.png', to: 'icon.png' },

        { from: 'robots.txt', to: 'robots.txt' },
        { from: '404.html', to: '404.html' },
        { from: 'site.webmanifest', to: 'site.webmanifest' },

        // PWA offline functionality
      ]
    })
  ]
});
