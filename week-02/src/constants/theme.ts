import '@/global.css';

export const Color = {
  canvas: '#181818',
  surface: '#202020',
  elevated: '#282828',
  subtle: '#141414',
  borderSubtle: '#262626',
  border: '#333333',
  borderStrong: '#4a4a47',
  text: '#f4f4f0',
  textSecondary: '#a8a8a2',
  textMuted: '#767670',
  textDisabled: '#4d4d49',
  accent: '#ffdd33',
  accentHover: '#ffe566',
  accentActive: '#e6c200',
  accentSubtle: 'rgba(255, 221, 51, 0.12)',
  accentBorder: 'rgba(255, 221, 51, 0.35)',
  onAccent: '#181818',
} as const;

export const Space = {
  x1: 4,
  x2: 8,
  x3: 12,
  x4: 16,
  x5: 20,
  x6: 24,
  x8: 32,
  x10: 40,
  x12: 48,
  x16: 64,
} as const;

export const Type = {
  family: 'Iosevka',
  size: {
    caption: 14,
    body: 16,
    value: 20,
    lead: 18,
    title: 24,
    metric: 32,
    display: 44,
  },
  weight: {
    regular: '400',
    bold: '700',
  },
  lineHeight: {
    caption: 18,
    body: 21,
    value: 23,
    lead: 23,
    title: 28,
    metric: 37,
    display: 50,
  },
  tracking: {
    wide: 0.84,
    tight: -0.88,
  },
} as const;

export const Layout = {
  contentWidth: 960,
  proseWidth: 560,
  borderWidth: 1,
  radius: 0,
} as const;

export const Motion = {
  duration: 120,
} as const;
