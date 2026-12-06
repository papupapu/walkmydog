module.exports = function (api) {
  api.cache(true);
  const config = {
    presets: ['babel-preset-expo'],
    plugins: [],
  };
  console.log('[babel.config.js] Loaded config:', JSON.stringify(config, null, 2));
  return config;
};