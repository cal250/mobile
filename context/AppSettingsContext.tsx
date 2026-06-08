import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AppSettingsContextValue {
  manualSearchEnabled: boolean;
  setManualSearchEnabled: (enabled: boolean) => void;
}

const MANUAL_SEARCH_KEY = '@lexi_manual_search';
const AppSettingsContext = createContext<AppSettingsContextValue | null>(null);

export function AppSettingsProvider({ children }: React.PropsWithChildren) {
  const [manualSearchEnabled, setManualSearchState] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(MANUAL_SEARCH_KEY).then((value) => {
      if (value === 'true') setManualSearchState(true);
      if (value === 'false') setManualSearchState(false);
    });
  }, []);

  const setManualSearchEnabled = (enabled: boolean) => {
    setManualSearchState(enabled);
    AsyncStorage.setItem(MANUAL_SEARCH_KEY, String(enabled));
  };

  const value = useMemo(
    () => ({ manualSearchEnabled, setManualSearchEnabled }),
    [manualSearchEnabled],
  );

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>;
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext);
  if (!context) throw new Error('useAppSettings must be used inside AppSettingsProvider');
  return context;
}
