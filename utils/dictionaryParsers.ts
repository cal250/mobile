import type { Definition, DictionaryEntry, Meaning } from '@/types/dictionary';

export function getPrimaryPhonetic(entry: DictionaryEntry): string {
  return entry.phonetic ?? entry.phonetics.find((item) => item.text)?.text ?? '';
}

export function getAudioUrls(entry: DictionaryEntry): string[] {
  return entry.phonetics
    .map((item) => item.audio?.trim())
    .filter((url): url is string => Boolean(url))
    .map((url) => (url.startsWith('http://') ? url.replace('http://', 'https://') : url));
}

export function getMeanings(entry: DictionaryEntry): Meaning[] {
  return Array.isArray(entry.meanings) ? entry.meanings : [];
}

export function getDefinitions(meaning: Meaning): Definition[] {
  return Array.isArray(meaning.definitions) ? meaning.definitions : [];
}
