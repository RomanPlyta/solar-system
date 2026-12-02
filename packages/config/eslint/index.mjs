import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';

export const library = tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  prettier,
);

export { prettier };
