import React, { createContext, useContext, useMemo, useState } from 'react';

import type { DictionaryResponse, SearchHistoryItem } from '@/types/dictionary';

interface AppContextValue {
  currentWord: string;
  searchHistory: SearchHistoryItem[];
  wordData: DictionaryResponse | null;
  setSearchHistory: (history: SearchHistoryItem[]) => void;
  clearWordData: () => void;
  setWordData: (data: DictionaryResponse, word: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: React.PropsWithChildren) {
  const [wordData, setData] = useState<DictionaryResponse | null>(null);
  const [currentWord, setCurrentWord] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);

  const value = useMemo(
    () => ({
      currentWord,
      searchHistory,
      wordData,
      clearWordData: () => {
        setData(null);
        setCurrentWord('');
      },
      setSearchHistory,
      setWordData: (data: DictionaryResponse, word: string) => {
        setData(data);
        setCurrentWord(word.trim().toLowerCase());
      },
    }),
    [currentWord, searchHistory, wordData],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used inside AppProvider');
  return context;
}
