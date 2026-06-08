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

export function uniqueRelatedWords(words: string[], limit = 16): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const word of words) {
    const trimmed = word.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
    if (result.length >= limit) break;
  }

  return result;
}

export function collectSynonyms(meaning: Meaning | undefined, definitions: Definition[]): string[] {
  return uniqueRelatedWords([
    ...(meaning?.synonyms ?? []),
    ...definitions.flatMap((item) => item.synonyms ?? []),
  ]);
}

export function collectAntonyms(meaning: Meaning | undefined, definitions: Definition[]): string[] {
  return uniqueRelatedWords([
    ...(meaning?.antonyms ?? []),
    ...definitions.flatMap((item) => item.antonyms ?? []),
  ]);
}
