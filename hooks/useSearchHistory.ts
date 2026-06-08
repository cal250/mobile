import { useCallback, useEffect, useState } from 'react';

import { useAppContext } from '@/context/AppContext';
import { addToHistory, clearHistory, getHistory, removeFromHistory } from '@/services/storageService';

export function useSearchHistory() {
  const { searchHistory, setSearchHistory } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      setSearchHistory(await getHistory());
    } finally {
      setIsLoading(false);
    }
  }, [setSearchHistory]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addWord = useCallback(async (word: string) => {
    setSearchHistory(await addToHistory(word));
  }, [setSearchHistory]);

  const removeItem = useCallback(async (word: string) => {
    setSearchHistory(await removeFromHistory(word));
  }, [setSearchHistory]);

  const clearAll = useCallback(async () => {
    await clearHistory();
    setSearchHistory([]);
  }, [setSearchHistory]);

  return { addWord, clearAll, history: searchHistory, isLoading, removeItem };
}
