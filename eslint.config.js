// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // Generated folders. `.expo/types` appears after the first run of the app and holds an unused directive.
    ignores: ['dist/*', 'ios/*', 'android/*', '.expo/*'],
  },
]);
