import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark';

interface ThemeModeContextValue {
  setThemeMode: (mode: ThemeMode) => void;
  themeMode: ThemeMode;
  toggleTheme: () => void;
}

const THEME_KEY = '@lexi_theme_mode';
const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

export function ThemeModeProvider({ children }: React.PropsWithChildren) {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((value) => {
      if (value === 'dark' || value === 'light') setThemeMode(value);
    });
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    AsyncStorage.setItem(THEME_KEY, mode);
  };

  const toggleTheme = () => applyTheme(themeMode === 'dark' ? 'light' : 'dark');

  const value = useMemo(
    () => ({ setThemeMode: applyTheme, themeMode, toggleTheme }),
    [themeMode],
  );
  return <ThemeModeContext.Provider value={value}>{children}</ThemeModeContext.Provider>;
}

export function useThemeMode() {
  const context = useContext(ThemeModeContext);
  if (!context) throw new Error('useThemeMode must be used inside ThemeModeProvider');
  return context;
}
