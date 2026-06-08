import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RecentWords from '@/components/dictionary/RecentWords';
import ErrorBanner from '@/components/feedback/ErrorBanner';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { AppError, SearchHistoryItem } from '@/types/dictionary';

interface HomeEmptyStateProps {
  error: AppError | null;
  history: SearchHistoryItem[];
  onRemoveHistory: (item: SearchHistoryItem) => void;
  onRetry?: () => void;
  onSelectHistory: (item: SearchHistoryItem) => void;
}

export default function HomeEmptyState({
  error,
  history,
  onRemoveHistory,
  onRetry,
  onSelectHistory,
}: HomeEmptyStateProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const hasHistory = history.length > 0;

  return (
    <View style={styles.empty}>
      {!hasHistory ? (
        <View style={styles.intro}>
          <Text style={[styles.lead, { color: palette.primary }]}>
            Every word has a story.
          </Text>
          <Text style={[styles.hint, { color: palette.secondary }]}>
            Search above for meaning, pronunciation, and usage.
          </Text>
        </View>
      ) : (
        <>
          <Text style={[styles.label, { color: palette.accent }]}>Recent</Text>
          <RecentWords history={history} onRemove={onRemoveHistory} onSelect={onSelectHistory} />
        </>
      )}

      {error ? (
        <ErrorBanner
          message={error.message}
          onRetry={onRetry}
          title={error.kind === 'not_found' ? 'Word not found' : 'Search failed'}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { gap: Spacing.xl, marginTop: Spacing['4xl'] },
  hint: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    lineHeight: 22,
    marginTop: Spacing.sm,
  },
  intro: { gap: Spacing.xs },
  label: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.sectionHead,
    fontWeight: '600',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  lead: {
    fontFamily: Typography.family.display,
    fontSize: 26,
    letterSpacing: -0.3,
    lineHeight: 32,
  },
});
