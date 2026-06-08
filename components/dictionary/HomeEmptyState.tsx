import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RecentWords from '@/components/dictionary/RecentWords';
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
      <Text style={[styles.word, { color: palette.primary }]}>Dictionary</Text>
      <Text style={styles.pos}>Search a word to begin.</Text>
      <RecentWords history={history} onSelect={onSelectHistory} />
      {error ? <Text style={styles.error}>{error.message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { gap: Spacing.sm, marginTop: Spacing['3xl'] },
  error: { color: Colors.error, fontFamily: Typography.family.sans, marginTop: Spacing.sm },
  pos: { color: Colors.ink.tertiary, fontFamily: Typography.family.sans, fontSize: 14 },
  word: { fontFamily: Typography.family.display, fontSize: 20 },
});
