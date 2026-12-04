const path = require('path');

module.exports = {
  entry: {
    app: {
      import: './js/app.js',
      filename: 'js/app.js',
    },
  },

  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    filename: 'js/[name].[id].[contenthash:8].js',
    chunkFilename: 'js/[name].[contenthash:8].js',
  },
};