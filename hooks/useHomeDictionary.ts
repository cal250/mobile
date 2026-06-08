import { useCallback, useEffect, useState } from 'react';

import { useAppContext } from '@/context/AppContext';
import { useAudio } from '@/hooks/useAudio';
import { useSavedWords } from '@/hooks/useSavedWords';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import { useWordDetailModel } from '@/hooks/useWordDetailModel';
import { useWordSearch } from '@/hooks/useWordSearch';
import type { SearchHistoryItem } from '@/types/dictionary';

export function useHomeDictionary() {
  const [word, setWord] = useState('');
  const [meaningIndex, setMeaningIndex] = useState(0);
  const [definitionIndex, setDefinitionIndex] = useState(0);
  const [tab, setTab] = useState<'definition' | 'example'>('definition');
  const { currentWord, wordData } = useAppContext();
  const historyState = useSearchHistory();
  const { history } = historyState;
  const saved = useSavedWords();
  const audio = useAudio();
  const searchState = useWordSearch();
  const entry = wordData?.[0];
  const detail = useWordDetailModel(entry, meaningIndex, definitionIndex, tab);

  useEffect(() => {
    setMeaningIndex(0);
    setDefinitionIndex(0);
    setTab('definition');
    if (currentWord) setWord(currentWord);
  }, [currentWord]);

  const stopAudio = audio.stop;
  useEffect(() => {
    stopAudio();
  }, [currentWord, detail.audioUrl, stopAudio]);

  const submit = useCallback(async () => { await searchState.search(word); }, [searchState, word]);
  const selectHistory = useCallback(async (item: SearchHistoryItem) => {
    setWord(item.word);
    await searchState.search(item.word);
  }, [searchState]);
  const playAudio = useCallback(() => {
    if (!detail.audioUrl) return;
    audio.toggle(detail.audioUrl);
  }, [audio, detail.audioUrl]);
  const stopAudioPlayback = audio.stop;
  const selectMeaning = useCallback((index: number) => {
    setMeaningIndex(index);
    setDefinitionIndex(0);
    setTab('definition');
  }, []);
  const nextDefinition = useCallback(() => {
    setDefinitionIndex((current) => detail.definitions.length ? (current + 1) % detail.definitions.length : 0);
    setTab('definition');
  }, [detail.definitions.length]);

  return {
    audio, definitionIndex, detail, entry, history, historyState, meaningIndex, nextDefinition, playAudio, saved, searchState, stopAudioPlayback,
    selectHistory, selectMeaning, setTab, setWord, submit, tab, word,
  };
}
