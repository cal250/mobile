import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppTopBar from '@/components/app/AppTopBar';
import ErrorBanner from '@/components/feedback/ErrorBanner';
import HomeEmptyState from '@/components/dictionary/HomeEmptyState';
import HomeWordCard from '@/components/dictionary/HomeWordCard';
import SearchBar from '@/components/dictionary/SearchBar';
import WordDetailsBelow from '@/components/dictionary/WordDetailsBelow';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing } from '@/constants/theme';
import { useAppSettings } from '@/context/AppSettingsContext';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useHomeDictionary } from '@/hooks/useHomeDictionary';

export default function HomeScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const { manualSearchEnabled } = useAppSettings();
  const home = useHomeDictionary();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.bg }]}>
      <AppTopBar />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SearchBar
          isLoading={home.searchState.status === 'loading'}
          onChangeText={home.setWord}
          onSubmit={home.submit}
          showSearchButton={manualSearchEnabled}
          value={home.word}
        />
        {home.searchState.inlineError ? (
          <ErrorBanner message={home.searchState.inlineError} title="Invalid word" />
        ) : null}

        {home.entry ? (
          <React.Fragment key={home.entry.word}>
            <HomeWordCard
              audioUrl={home.detail.audioUrl}
              body={home.detail.body}
              definition={home.detail.definition}
              definitionCount={home.detail.definitions.length}
              definitionIndex={home.definitionIndex}
              entry={home.entry}
              audioState={home.audio.state}
              isSaved={home.saved.isSaved(home.entry.word)}
              meaning={home.detail.meaning}
              meaningIndex={home.meaningIndex}
              meanings={home.detail.meanings}
              onAudioPress={home.playAudio}
              onAudioStop={home.stopAudioPlayback}
              showAudioStop={home.audio.canStop}
              onMeaningSelect={home.selectMeaning}
              onNextDefinition={home.nextDefinition}
              onTabSelect={home.setTab}
              onToggleSave={() => home.saved.toggleWord(home.entry!.word)}
              tab={home.tab}
            />
            <WordDetailsBelow definitions={home.detail.definitions} meaning={home.detail.meaning} />
          </React.Fragment>
        ) : (
          <HomeEmptyState
            error={home.searchState.error}
            history={home.history}
            onRemoveHistory={(item) => home.historyState.removeItem(item.word)}
            onRetry={home.submit}
            onSelectHistory={home.selectHistory}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: Spacing['4xl'] },
  screen: { flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.sm },
});
