import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Spacing, Typography } from '@/constants/theme';

export interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  visible: boolean;
  duration?: number;
}

interface ToastProps {
  toast: ToastState;
  onHide: () => void;
}

export default function Toast({ toast, onHide }: ToastProps) {
  useEffect(() => {
    if (!toast.visible) return;
    const timer = setTimeout(onHide, toast.duration ?? 3000);
    return () => clearTimeout(timer);
  }, [onHide, toast.duration, toast.visible]);

  if (!toast.visible) return null;

  return (
    <View style={[styles.toast, styles[toast.type]]}>
      <Text style={styles.message}>{toast.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    borderRadius: Radius.md,
    bottom: Spacing.xl,
    left: Spacing.base,
    padding: Spacing.base,
    position: 'absolute',
    right: Spacing.base,
  },
  message: { color: Colors.ink.inverted, fontFamily: Typography.family.sans },
  success: { backgroundColor: Colors.success },
  error: { backgroundColor: Colors.error },
  info: { backgroundColor: Colors.info },
});
