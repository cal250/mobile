import type { ThemeMode } from '@/context/ThemeModeContext';
import { Colors, DarkColors } from '@/constants/theme';

export function getDictionaryPalette(themeMode: ThemeMode) {
  const dark = themeMode === 'dark';
  const c = dark ? DarkColors : Colors;

  return {
    accent: c.accent.primary,
    accentLight: c.accent.light,
    antonymBg: dark ? '#1A1816' : '#F3F1EE',
    antonymChip: dark ? '#242220' : '#FFFFFF',
    audioBg: c.audio.bg,
    audioIdle: c.audio.idle,
    audioPlaying: c.audio.playing,
    bg: c.bg.primary,
    border: c.border.light,
    borderStrong: c.border.medium,
    card: c.bg.elevated,
    cardSecondary: c.bg.secondary,
    definition: c.ink.primary,
    error: Colors.error,
    errorBg: dark ? '#2A1818' : Colors.errorBg,
    field: c.bg.secondary,
    header: c.bg.primary,
    headerText: c.ink.primary,
    highlight: c.highlight,
    infoBg: dark ? '#1A2028' : Colors.infoBg,
    link: c.link,
    overlay: c.bg.overlay,
    primary: c.ink.primary,
    secondary: c.ink.secondary,
    success: Colors.success,
    successBg: dark ? '#1A2E24' : Colors.successBg,
    synonymBg: dark ? '#181A18' : '#F0F2EF',
    synonymChip: dark ? '#222422' : '#FFFFFF',
    tab: c.bg.secondary,
    tabActive: c.ink.primary,
    tertiary: c.ink.tertiary,
  };
}
