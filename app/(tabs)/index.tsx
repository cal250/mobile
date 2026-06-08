import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppTopBar from '@/components/app/AppTopBar';
import HomeEmptyState from '@/components/dictionary/HomeEmptyState';
import HomeWordCard from '@/components/dictionary/HomeWordCard';
import SearchBar from '@/components/dictionary/SearchBar';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useHomeDictionary } from '@/hooks/useHomeDictionary';

export default function HomeScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const home = useHomeDictionary();

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.bg }]}>
      <AppTopBar onMenuPress={() => router.push('/more')} />
      <SearchBar isLoading={home.searchState.status === 'loading'} onChangeText={home.setWord} onSubmit={home.submit} value={home.word} />
      {home.searchState.inlineError ? <Text style={styles.error}>{home.searchState.inlineError}</Text> : null}
      {home.entry ? <HomeWordCard audioUrl={home.audioUrl} body={home.body} definition={home.definition} entry={home.entry}
        isPlaying={home.audio.isPlaying} isSaved={home.saved.isSaved(home.entry.word)} meaning={home.meaning}
        meaningIndex={home.meaningIndex} meanings={home.meanings} onAudioPress={home.playAudio}
        onMeaningSelect={home.selectMeaning} onTabSelect={home.setTab} onToggleSave={() => home.saved.toggleWord(home.entry!.word)} tab={home.tab} />
        : <HomeEmptyState error={home.searchState.error} history={home.history} onSelectHistory={home.selectHistory} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  error: { color: Colors.error, fontFamily: Typography.family.sans, marginTop: Spacing.sm },
  screen: { flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.base },
});
