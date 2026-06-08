import { useCallback, useEffect, useState } from 'react';

import { getSavedWords, toggleSavedWord } from '@/services/savedWordsService';
import type { SavedWordItem } from '@/types/dictionary';

export function useSavedWords() {
  const [savedWords, setSavedWords] = useState<SavedWordItem[]>([]);

  const refresh = useCallback(async () => {
    setSavedWords(await getSavedWords());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const toggleWord = useCallback(async (word: string) => {
    const updated = await toggleSavedWord(word);
    setSavedWords(updated);
    return updated.some((item) => item.word === word.trim().toLowerCase());
  }, []);

  const isSaved = useCallback((word: string) => (
    savedWords.some((item) => item.word === word.trim().toLowerCase())
  ), [savedWords]);

  return { isSaved, refresh, savedWords, toggleWord };
}
