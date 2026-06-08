import AsyncStorage from '@react-native-async-storage/async-storage';

import type { SearchHistoryItem } from '@/types/dictionary';

const HISTORY_KEY = '@lexi_search_history';
const MAX_HISTORY_ITEMS = 50;

export async function getHistory(): Promise<SearchHistoryItem[]> {
  const raw = await AsyncStorage.getItem(HISTORY_KEY);
  return raw ? (JSON.parse(raw) as SearchHistoryItem[]) : [];
}

export async function addToHistory(word: string): Promise<SearchHistoryItem[]> {
  const existing = await getHistory();
  const normalized = word.trim().toLowerCase();
  const filtered = existing.filter((item) => item.word.toLowerCase() !== normalized);
  const updated = [{ word: normalized, searchedAt: Date.now() }, ...filtered];

  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated.slice(0, MAX_HISTORY_ITEMS)));
  return updated.slice(0, MAX_HISTORY_ITEMS);
}

export async function removeFromHistory(word: string): Promise<SearchHistoryItem[]> {
  const normalized = word.trim().toLowerCase();
  const updated = (await getHistory()).filter((item) => item.word.toLowerCase() !== normalized);
  await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  return updated;
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(HISTORY_KEY);
}
