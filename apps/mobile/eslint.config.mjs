import { prettier } from '@solar/config/eslint';
import expoConfig from 'eslint-config-expo/flat.js';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  expoConfig,
  prettier,
  { ignores: ['dist/*', '.expo/*', 'nativewind-env.d.ts', 'expo-env.d.ts'] },
]);
