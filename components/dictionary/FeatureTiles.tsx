import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Radius, Spacing, Typography } from '@/constants/theme';

export default function FeatureTiles() {
  return (
    <View style={styles.row}>
      <Tile color="#F7D46A" icon="book-outline" title="Dictionary (A-Z)" />
      <Tile color="#62E27B" icon="scan-outline" title="Scan words" />
    </View>
  );
}

function Tile({ color, icon, title }: { color: string; icon: keyof typeof Ionicons.glyphMap; title: string }) {
  return (
    <View style={[styles.tile, { backgroundColor: color }]}>
      <Ionicons color="#242424" name={icon} size={24} />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xl },
  tile: { borderRadius: Radius.md, flex: 1, gap: Spacing.sm, minHeight: 72, padding: Spacing.md },
  title: { color: '#1B1B1B', fontFamily: Typography.family.sans, fontSize: 13, fontWeight: '700' },
});
