import type { Config } from 'tailwindcss';
import { colors, fontSize, spacing } from './tokens';

const preset: Partial<Config> = {
  theme: {
    extend: {
      colors,
      fontSize: fontSize as unknown as Record<string, [string, { lineHeight: string }]>,
      spacing,
    },
  },
};

export default preset;
