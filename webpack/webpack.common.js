const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const Dotenv = require('dotenv-webpack');

const CURRENT_WORKING_DIR = process.cwd();

module.exports = {
  entry: [path.join(CURRENT_WORKING_DIR, 'client/app/index.js')],
  // react-accessible-accordion feature-detects React 18's useId and falls
  // back to its own id generator on React 16, so this warning is harmless.
  ignoreWarnings: [
    {
      module: /react-accessible-accordion/,
      message: /useId/
    }
  ],
  resolve: {
    extensions: ['.js', '.json', '.css', '.scss', '.html'],
    alias: {
      app: path.join(CURRENT_WORKING_DIR, 'client/app')
    }
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        loader: 'babel-loader',
        exclude: /(node_modules)/
      }
    ]
  },
  plugins: [
    // systemvars lets hosts like Render inject env vars without a .env file
    new Dotenv({ systemvars: true }),
    new CopyWebpackPlugin({
      patterns: [
        {
          from: 'client/public',
          globOptions: { ignore: ['**/index.html'] }
        }
      ]
    })
  ]
};
