import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { useAppContext } from '@/context/AppContext';
import { useToast } from '@/context/ToastContext';
import { fetchWord } from '@/services/dictionaryApi';
import { addToHistory } from '@/services/storageService';
import type { AppError, DictionaryResponse, SearchStatus } from '@/types/dictionary';
import { normalizeWordInput, validateWord } from '@/utils/validation';

export function useWordSearch() {
  const [error, setError] = useState<AppError | null>(null);
  const [entries, setEntries] = useState<DictionaryResponse>([]);
  const [inlineError, setInlineError] = useState<string | null>(null);
  const [status, setStatus] = useState<SearchStatus>('idle');
  const { clearWordData, setSearchHistory, setWordData } = useAppContext();
  const { showToast } = useToast();

  const search = useCallback(async (word: string): Promise<boolean> => {
    const validationError = validateWord(word);
    if (validationError) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return setInlineError(validationError), false;
    }
    const normalizedWord = normalizeWordInput(word);
    setError(null);
    setInlineError(null);
    setStatus('loading');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    try {
      const data = await fetchWord(normalizedWord);
      setEntries(data); setWordData(data, normalizedWord);
      setSearchHistory(await addToHistory(normalizedWord));
      setStatus('success');
      return true;
    } catch (err) {
      const appError = err as AppError;
      clearWordData();
      setEntries([]);
      setError(appError);
      setStatus('error');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      showToast({ type: 'error', message: appError.message });
      return false;
    }
  }, [clearWordData, setSearchHistory, setWordData, showToast]);

  const reset = useCallback(() => {
    setError(null); setEntries([]); setInlineError(null);
    setStatus('idle');
  }, []);
  return { entries, error, inlineError, reset, search, status };
}
