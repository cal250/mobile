import type { ThemeMode } from '@/context/ThemeModeContext';

export function getDictionaryPalette(themeMode: ThemeMode) {
  const dark = themeMode === 'dark';

  return {
    antonymBg: dark ? '#3B292E' : '#FFF0EC',
    bg: dark ? '#20233D' : '#F4F4F4',
    card: dark ? '#282C4A' : '#FFFFFF',
    definition: dark ? '#CED3EE' : '#4B4B4B',
    field: dark ? '#303452' : '#EAEAEA',
    primary: dark ? '#FFFFFF' : '#171717',
    secondary: dark ? '#A9AEC8' : '#696969',
    synonymBg: dark ? '#263B31' : '#EEFBEF',
    synonymChip: dark ? '#4E6D5B' : '#C9F6A4',
    tab: dark ? '#3B4060' : '#FFFFFF',
    antonymChip: dark ? '#694A4E' : '#FFD8CF',
    warm: dark ? '#E4C64A' : '#F7D46A',
  };
}
