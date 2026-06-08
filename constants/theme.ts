export const Colors = {
  bg: { primary: '#F9F8F6', secondary: '#F1EFEB', elevated: '#FFFFFF', dark: '#0C0B0A', overlay: 'rgba(12, 11, 10, 0.45)' },
  ink: { primary: '#1C1B19', secondary: '#5E5A55', tertiary: '#9C968E', inverted: '#F9F8F6' },
  accent: { primary: '#7A6A58', light: '#EDE8E1', dark: '#5C4F42' },
  link: '#5C6B73',
  highlight: '#C4B5A0',
  audio: { idle: '#1C1B19', playing: '#1C1B19', bg: '#EDE8E1' },
  border: { light: '#E6E2DC', medium: '#D4CEC6', dark: '#5E5A55', accent: '#7A6A58' },
  success: '#2D6A4F',
  successBg: '#E8F0EC',
  error: '#9B2C2C',
  errorBg: '#F8EDED',
  info: '#5C6B73',
  infoBg: '#EEF1F3',
  light: {
    text: '#1C1B19',
    background: '#F9F8F6',
    tint: '#7A6A58',
    icon: '#5E5A55',
    tabIconDefault: '#9C968E',
    tabIconSelected: '#1C1B19',
  },
  dark: {
    text: '#F0EEEA',
    background: '#0C0B0A',
    tint: '#C4B5A0',
    icon: '#9C968E',
    tabIconDefault: '#6B6660',
    tabIconSelected: '#F0EEEA',
  },
};

export const DarkColors = {
  bg: { primary: '#0C0B0A', secondary: '#161514', elevated: '#1E1D1B', dark: '#000000', overlay: 'rgba(0, 0, 0, 0.7)' },
  ink: { primary: '#F0EEEA', secondary: '#A8A29A', tertiary: '#6B6660', inverted: '#0C0B0A' },
  accent: { primary: '#C4B5A0', light: '#2A2724', dark: '#D8CCBA' },
  link: '#9AABB8',
  highlight: '#8A7B68',
  audio: { idle: '#F0EEEA', playing: '#F0EEEA', bg: '#2A2724' },
  border: { light: '#2A2724', medium: '#3D3A36', dark: '#6B6660', accent: '#8A7B68' },
};

export const Typography = {
  family: {
    body: 'PlayfairDisplay_400Regular',
    display: 'PlayfairDisplay_700Bold',
    displayItalic: 'PlayfairDisplay_700BoldItalic',
    sans: 'System',
  },
  size: {
    wordTitle: 42,
    phonetic: 15,
    sectionHead: 11,
    body: 18,
    bodySmall: 15,
    label: 13,
    caption: 11,
    button: 15,
  },
  lineHeight: { tight: 1.15, normal: 1.5, relaxed: 1.65 },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 72,
};

export const Radius = { sm: 4, md: 8, lg: 12, xl: 16, full: 9999 };

export const Shadows = {
  subtle: {
    shadowColor: '#1C1B19',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
};

export const Fonts = { sans: 'System', serif: 'Georgia', rounded: 'System', mono: 'Courier New' };
