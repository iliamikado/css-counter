import { defineConfig } from '@rspack/cli';
import { HtmlRspackPlugin, CssExtractRspackPlugin } from '@rspack/core';

export default defineConfig({
  mode: 'production',
  devtool: 'source-map', 
  entry: {
    main: './src/index.ts',
  },
  optimization: {
    minimize: false
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          CssExtractRspackPlugin.loader, 
          'css-loader',
          {
            loader: 'sass-loader',
            options: {
              sourceMap: true,
            },
          },
        ],
        type: 'javascript/auto',
      },
      {
        test: /\.ts$/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
            },
          },
        },
        type: 'javascript/auto',
      },
    ],
  },
  plugins: [
    new HtmlRspackPlugin({ template: './index.html' }),
    new CssExtractRspackPlugin({
      filename: '[name].[contenthash].css',
    }),
  ],
});