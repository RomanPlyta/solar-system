export const colors = {
  background: '#ffffff',
  foreground: '#111827',
  muted: '#6b7280',
  border: '#e5e7eb',
  orbit: '#d1d5db',
  sun: '#f59e0b',
  planet: '#9ca3af',
  primary: '#111827',
  'primary-foreground': '#ffffff',
} as const;

export const fontSize = {
  caption: ['12px', { lineHeight: '16px' }],
  body: ['14px', { lineHeight: '20px' }],
  title: ['20px', { lineHeight: '28px' }],
} as const;

export const spacing = {
  screen: '16px',
} as const;
