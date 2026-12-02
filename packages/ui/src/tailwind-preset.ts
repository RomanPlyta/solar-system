import type { Config } from 'tailwindcss';
import { colors } from './tokens';

const preset: Partial<Config> = {
  theme: { extend: { colors } },
};

export default preset;
