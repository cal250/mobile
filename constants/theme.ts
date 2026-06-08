/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

export const Colors = {
  bg: { primary: '#F8F8F8', secondary: '#EFEFEF', elevated: '#FFFFFF', dark: '#1F2427', overlay: 'rgba(0, 0, 0, 0.34)' },
  ink: { primary: '#333333', secondary: '#646464', tertiary: '#B7B7B7', inverted: '#F4F4F4' },
  accent: { primary: '#2F80ED', light: '#E7F0FF', dark: '#1C64C8' },
  audio: { idle: '#2F80ED', playing: '#2F80ED', bg: 'transparent' },
  border: { light: '#DFDFDF', medium: '#BDBDBD', dark: '#777777', accent: '#2F80ED' },
  success: '#15803D',
  successBg: '#DCFCE7',
  error: '#DC2626',
  errorBg: '#FEE2E2',
  info: '#1D4ED8',
  infoBg: '#DBEAFE',
  light: { text: '#333333', background: '#F8F8F8', tint: '#2F80ED', icon: '#646464', tabIconDefault: '#646464', tabIconSelected: '#2F80ED' },
  dark: { text: '#F4F4F4', background: '#1F2427', tint: '#4D9BFF', icon: '#9B9B9B', tabIconDefault: '#9B9B9B', tabIconSelected: '#4D9BFF' },
};

export const Typography = {
  family: {
    body: 'PlayfairDisplay_400Regular',
    display: 'PlayfairDisplay_700Bold',
    displayItalic: 'PlayfairDisplay_700BoldItalic',
    sans: 'System',
  },
  size: { wordTitle: 44, phonetic: 16, body: 15, bodySmall: 14, label: 13, button: 15 },
  lineHeight: { tight: 1.25, normal: 1.55, relaxed: 1.75 },
};

export const Spacing = { xs: 4, sm: 8, md: 12, base: 16, lg: 20, xl: 24, '2xl': 32, '3xl': 48 };
export const Radius = { sm: 6, md: 10, lg: 16, full: 9999 };

export const Fonts = { sans: 'System', serif: 'Georgia', rounded: 'System', mono: 'Courier New' };
