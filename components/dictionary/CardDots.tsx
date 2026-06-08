import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Colors, Spacing } from '@/constants/theme';

interface CardDotsProps {
  count: number;
  index: number;
}

export default function CardDots({ count, index }: CardDotsProps) {
  if (count <= 1) return null;

  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, itemIndex) => (
        <View key={itemIndex} style={[styles.dot, itemIndex === index && styles.active]} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  active: { backgroundColor: Colors.ink.primary },
  dot: { backgroundColor: Colors.border.medium, borderRadius: 4, height: 6, width: 6 },
  row: { alignItems: 'center', flexDirection: 'row', gap: Spacing.xs, justifyContent: 'center', marginTop: Spacing.base },
});
