module.exports = function (api) {
  api.cache(true);
  const config = {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
    plugins: [],
  };
  return config;
};