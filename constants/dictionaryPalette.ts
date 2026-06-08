import type { ThemeMode } from '@/context/ThemeModeContext';

export function getDictionaryPalette(themeMode: ThemeMode) {
  const dark = themeMode === 'dark';

  return {
    bg: dark ? '#1F2427' : '#F8F8F8',
    card: dark ? '#2A2F32' : '#FFFFFF',
    definition: dark ? '#BDBDBD' : '#646464',
    field: dark ? '#2A2F32' : '#EFEFEF',
    primary: dark ? '#F4F4F4' : '#333333',
    secondary: dark ? '#888888' : '#646464',
    tab: dark ? '#3A4145' : '#FFFFFF',
  };
}
