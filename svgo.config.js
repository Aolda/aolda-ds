module.exports = {
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          removeViewBox: false,
          removeUselessStrokeAndFill: false,
        },
      },
    },
    'removeDimensions',
    { name: 'removeScriptElement' },
    { name: 'removeStyleElement' },
  ],
};
