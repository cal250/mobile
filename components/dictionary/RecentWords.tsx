import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import * as Haptics from 'expo-haptics';

import { Colors, Spacing, Typography } from '@/constants/theme';
import type { SearchHistoryItem } from '@/types/dictionary';

interface RecentWordsProps {
  history: SearchHistoryItem[];
  onSelect: (item: SearchHistoryItem) => void;
}

export default function RecentWords({ history, onSelect }: RecentWordsProps) {
  const selectItem = useCallback((item: SearchHistoryItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(item);
  }, [onSelect]);

  const renderItem = useCallback(({ item }: { item: SearchHistoryItem }) => (
    <TouchableOpacity activeOpacity={0.75} onPress={() => selectItem(item)} style={styles.chip}>
      <Text style={styles.text}>{item.word}</Text>
    </TouchableOpacity>
  ), [selectItem]);

  return (
    <FlatList
      data={history.slice(0, 8)}
      keyExtractor={(item) => item.word}
      renderItem={renderItem}
      scrollEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: Spacing.xs,
  },
  text: { color: Colors.ink.secondary, fontFamily: Typography.family.sans, fontSize: 15 },
});
