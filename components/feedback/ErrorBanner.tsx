import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  title?: string;
}

export default function ErrorBanner({ message, onRetry, title = 'Something went wrong' }: ErrorBannerProps) {
  return (
    <View style={styles.banner}>
      <View style={styles.icon}><Ionicons color={Colors.error} name="alert-circle" size={20} /></View>
      <View style={styles.copy}><Text style={styles.title}>{title}</Text><Text style={styles.message}>{message}</Text></View>
      {onRetry ? <TouchableOpacity activeOpacity={0.75} onPress={onRetry} style={styles.retry}><Text style={styles.retryText}>Retry</Text></TouchableOpacity> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { alignItems: 'center', backgroundColor: Colors.errorBg, borderRadius: Radius.lg, flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md, padding: Spacing.md },
  copy: { flex: 1 },
  icon: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: Radius.full, height: 34, justifyContent: 'center', width: 34 },
  message: { color: '#7F1D1D', fontFamily: Typography.family.sans, fontSize: 13, lineHeight: 18 },
  retry: { backgroundColor: '#7F1D1D', borderRadius: Radius.full, paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  retryText: { color: '#FFFFFF', fontFamily: Typography.family.sans, fontSize: 12, fontWeight: '800' },
  title: { color: '#7F1D1D', fontFamily: Typography.family.sans, fontSize: 14, fontWeight: '900' },
});
