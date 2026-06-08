import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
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
      <Ionicons color={Colors.ink.inverted} name={toast.type === 'error' ? 'alert-circle' : 'checkmark-circle'} size={18} />
      <Text style={styles.message}>{toast.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: {
    borderRadius: Radius.md,
    bottom: Spacing.xl,
    elevation: 8,
    flexDirection: 'row',
    gap: Spacing.sm,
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
