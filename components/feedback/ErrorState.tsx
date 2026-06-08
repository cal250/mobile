import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Something went wrong</Text>
      <Text style={styles.message}>{message}</Text>
      {onRetry ? (
        <TouchableOpacity activeOpacity={0.75} onPress={onRetry} style={styles.button}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing['2xl'] },
  title: { color: Colors.error, fontFamily: Typography.family.display, fontSize: 22 },
  message: { color: Colors.ink.secondary, fontFamily: Typography.family.sans, textAlign: 'center' },
  button: { backgroundColor: Colors.accent.primary, borderRadius: Radius.md, padding: Spacing.md },
  buttonText: { color: Colors.ink.inverted, fontFamily: Typography.family.sans },
});
