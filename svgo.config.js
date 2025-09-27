module.exports = {
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          removeViewBox: false,
        },
      },
    },
    'removeDimensions',
    { name: 'removeScriptElement' },
    { name: 'removeStyleElement' },
  ],
};
