import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing, Typography } from '@/constants/theme';

interface EmptyStateProps {
  title: string;
  message: string;
}

export default function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>Aa</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing['3xl'] },
  icon: { color: Colors.accent.primary, fontFamily: Typography.family.display, fontSize: 42 },
  title: { color: Colors.ink.primary, fontFamily: Typography.family.display, fontSize: 22 },
  message: {
    color: Colors.ink.secondary,
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    textAlign: 'center',
  },
});
