import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import * as Haptics from 'expo-haptics';

import HistoryRow from '@/components/dictionary/HistoryRow';
import { Spacing } from '@/constants/theme';
import type { SearchHistoryItem } from '@/types/dictionary';

interface RecentWordsProps {
  history: SearchHistoryItem[];
  onRemove: (item: SearchHistoryItem) => void;
  onSelect: (item: SearchHistoryItem) => void;
}

export default function RecentWords({ history, onRemove, onSelect }: RecentWordsProps) {
  const selectItem = useCallback((item: SearchHistoryItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(item);
  }, [onSelect]);

  if (!history.length) return null;

  return (
    <View style={styles.list}>
      {history.slice(0, 8).map((item) => (
        <HistoryRow
          key={item.word}
          onPress={() => selectItem(item)}
          onRemove={() => onRemove(item)}
          showArrow
          word={item.word}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { marginTop: Spacing.xs },
});
