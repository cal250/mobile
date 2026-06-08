import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RecentWords from '@/components/dictionary/RecentWords';
import ErrorBanner from '@/components/feedback/ErrorBanner';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { AppError, SearchHistoryItem } from '@/types/dictionary';

interface HomeEmptyStateProps {
  error: AppError | null;
  history: SearchHistoryItem[];
  onSelectHistory: (item: SearchHistoryItem) => void;
}

export default function HomeEmptyState({ error, history, onSelectHistory }: HomeEmptyStateProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.empty}>
      <Text style={[styles.word, { color: palette.primary }]}>Search history</Text>
      <Text style={styles.pos}>Pick a recent word or search a new one.</Text>
      <RecentWords history={history} onSelect={onSelectHistory} />
      {error ? <ErrorBanner message={error.message} title={error.kind === 'not_found' ? 'Word not found' : 'Search failed'} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { gap: Spacing.sm, marginTop: Spacing['3xl'] },
  pos: { color: Colors.ink.tertiary, fontFamily: Typography.family.sans, fontSize: 14 },
  word: { fontFamily: Typography.family.sans, fontSize: 18, fontWeight: '800' },
});
