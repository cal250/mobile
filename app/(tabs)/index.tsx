import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppTopBar from '@/components/app/AppTopBar';
import ErrorBanner from '@/components/feedback/ErrorBanner';
import FeatureTiles from '@/components/dictionary/FeatureTiles';
import HomeEmptyState from '@/components/dictionary/HomeEmptyState';
import HomeWordCard from '@/components/dictionary/HomeWordCard';
import SearchHistoryDrawer from '@/components/dictionary/SearchHistoryDrawer';
import SearchBar from '@/components/dictionary/SearchBar';
import WordDetailsBelow from '@/components/dictionary/WordDetailsBelow';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useHomeDictionary } from '@/hooks/useHomeDictionary';

export default function HomeScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const home = useHomeDictionary();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const selectDrawerItem = useCallback(async (item: Parameters<typeof home.selectHistory>[0]) => {
    closeDrawer();
    await home.selectHistory(item);
  }, [closeDrawer, home]);
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.bg }]}>
      <AppTopBar onMenuPress={() => setDrawerOpen(true)} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SearchBar isLoading={home.searchState.status === 'loading'} onChangeText={home.setWord} onSubmit={home.submit} value={home.word} />
        {home.searchState.inlineError ? <ErrorBanner message={home.searchState.inlineError} title="Check the word" /> : null}
        <FeatureTiles />
        {home.entry ? <><HomeWordCard audioUrl={home.detail.audioUrl} body={home.detail.body} definition={home.detail.definition}
          definitionCount={home.detail.definitions.length} definitionIndex={home.definitionIndex} entry={home.entry}
          isPlaying={home.audio.isPlaying} isSaved={home.saved.isSaved(home.entry.word)} meaning={home.detail.meaning}
          meaningIndex={home.meaningIndex} meanings={home.detail.meanings} onAudioPress={home.playAudio}
          onMeaningSelect={home.selectMeaning} onNextDefinition={home.nextDefinition} onTabSelect={home.setTab}
          onToggleSave={() => home.saved.toggleWord(home.entry!.word)} tab={home.tab} />
          <WordDetailsBelow definitions={home.detail.definitions} meaning={home.detail.meaning} /></>
          : <HomeEmptyState error={home.searchState.error} history={home.history} onSelectHistory={home.selectHistory} />}
      </ScrollView>
      <SearchHistoryDrawer history={home.history} onClear={home.historyState.clearAll} onClose={closeDrawer} onSelect={selectDrawerItem} visible={drawerOpen} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  content: { paddingBottom: Spacing['3xl'] },
  screen: { flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.base },
});
