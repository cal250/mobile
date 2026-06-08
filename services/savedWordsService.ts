import AsyncStorage from '@react-native-async-storage/async-storage';

import type { SavedWordItem } from '@/types/dictionary';

const SAVED_WORDS_KEY = '@lexi_saved_words';

export async function getSavedWords(): Promise<SavedWordItem[]> {
  const raw = await AsyncStorage.getItem(SAVED_WORDS_KEY);
  return raw ? (JSON.parse(raw) as SavedWordItem[]) : [];
}

export async function isWordSaved(word: string): Promise<boolean> {
  const normalized = word.trim().toLowerCase();
  return (await getSavedWords()).some((item) => item.word === normalized);
}

export async function toggleSavedWord(word: string): Promise<SavedWordItem[]> {
  const normalized = word.trim().toLowerCase();
  const existing = await getSavedWords();
  const isSaved = existing.some((item) => item.word === normalized);
  const updated = isSaved
    ? existing.filter((item) => item.word !== normalized)
    : [{ word: normalized, savedAt: Date.now() }, ...existing];

  await AsyncStorage.setItem(SAVED_WORDS_KEY, JSON.stringify(updated));
  return updated;
}
