import { useCallback, useEffect, useMemo, useState } from 'react';

import { useAppContext } from '@/context/AppContext';
import { useAudio } from '@/hooks/useAudio';
import { useSavedWords } from '@/hooks/useSavedWords';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import { useWordSearch } from '@/hooks/useWordSearch';
import type { SearchHistoryItem } from '@/types/dictionary';
import { getAudioUrls, getDefinitions, getMeanings } from '@/utils/dictionaryParsers';

export function useHomeDictionary() {
  const [word, setWord] = useState('');
  const [meaningIndex, setMeaningIndex] = useState(0);
  const [tab, setTab] = useState<'definition' | 'example'>('definition');
  const { currentWord, wordData } = useAppContext();
  const { history } = useSearchHistory();
  const saved = useSavedWords();
  const audio = useAudio();
  const searchState = useWordSearch();
  const entry = wordData?.[0];
  const meanings = useMemo(() => entry ? getMeanings(entry) : [], [entry]);
  const meaning = meanings[meaningIndex];
  const definition = meaning ? getDefinitions(meaning)[0] : null;
  const audioUrl = entry ? getAudioUrls(entry)[0] : undefined;
  const body = tab === 'example' ? definition?.example ?? '' : definition?.definition ?? '';

  useEffect(() => { setMeaningIndex(0); setTab('definition'); }, [currentWord]);
  const submit = useCallback(async () => { await searchState.search(word); }, [searchState, word]);
  const selectHistory = useCallback(async (item: SearchHistoryItem) => {
    setWord(item.word);
    await searchState.search(item.word);
  }, [searchState]);
  const playAudio = useCallback(() => {
    if (!audioUrl) return;
    if (audio.isPlaying) audio.pause(); else audio.play(audioUrl);
  }, [audio, audioUrl]);
  const selectMeaning = useCallback((index: number) => {
    setMeaningIndex(index);
    setTab('definition');
  }, []);

  return {
    audio, audioUrl, body, definition, entry, history, meaning, meaningIndex,
    meanings, playAudio, saved, searchState, selectHistory, selectMeaning,
    setTab, setWord, submit, tab, word,
  };
}
