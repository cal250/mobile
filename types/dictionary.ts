export interface Phonetic {
  text?: string;
  audio?: string;
  sourceUrl?: string;
}

export interface Definition {
  definition: string;
  example?: string;
  synonyms: string[];
  antonyms: string[];
}

export interface Meaning {
  partOfSpeech: string;
  definitions: Definition[];
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic?: string;
  phonetics: Phonetic[];
  meanings: Meaning[];
}

export type DictionaryResponse = DictionaryEntry[];
export type SearchStatus = 'idle' | 'loading' | 'success' | 'error';
export type ErrorKind = 'not_found' | 'network' | 'unknown';

export interface AppError {
  kind: ErrorKind;
  message: string;
}

export interface SearchHistoryItem {
  word: string;
  searchedAt: number;
}

export interface SavedWordItem {
  word: string;
  savedAt: number;
}
