const preset = require('@solar/ui/tailwind-preset').default;

module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset'), preset],
};
