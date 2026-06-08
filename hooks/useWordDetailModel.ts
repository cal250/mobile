import { useMemo } from 'react';

import type { DictionaryEntry } from '@/types/dictionary';
import { getAudioUrls, getDefinitions, getMeanings } from '@/utils/dictionaryParsers';

export function useWordDetailModel(entry: DictionaryEntry | undefined, meaningIndex: number, definitionIndex: number, tab: 'definition' | 'example') {
  const meanings = useMemo(() => entry ? getMeanings(entry) : [], [entry]);
  const meaning = meanings[meaningIndex];
  const definitions = useMemo(() => meaning ? getDefinitions(meaning) : [], [meaning]);
  const definition = definitions[definitionIndex] ?? null;
  const audioUrl = entry ? getAudioUrls(entry)[0] : undefined;
  const related = [
    ...(definition?.synonyms ?? []),
    ...(definition?.antonyms ?? []),
    ...(meaning?.synonyms ?? []),
    ...(meaning?.antonyms ?? []),
  ].slice(0, 5);
  const fallback = related.length ? `Related: ${related.join(', ')}` : 'No extra detail is available for this item.';
  const body = tab === 'example' ? definition?.example ?? fallback : definition?.definition ?? '';

  return { audioUrl, body, definition, definitions, meaning, meanings };
}
