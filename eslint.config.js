// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// Get the expo config and override resolver settings
const configs = expoConfig.map((config) => {
  if (config.settings && config.settings['import/resolver']) {
    // Override to use node resolver instead of typescript resolver
    return {
      ...config,
      settings: {
        ...config.settings,
        'import/resolver': {
          node: {
            extensions: ['.js', '.jsx', '.ts', '.tsx'],
          },
        },
      },
    };
  }
  return config;
});

module.exports = defineConfig([
  ...configs,
  {
    ignores: ['dist/*'],
  },
  {
    rules: {
      'import/no-unresolved': 'off',
    },
  },
]);
