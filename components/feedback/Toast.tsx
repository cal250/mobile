import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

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
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!toast.visible) return;
    Animated.timing(opacity, { duration: 180, toValue: 1, useNativeDriver: true }).start();
    const timer = setTimeout(() => {
      Animated.timing(opacity, { duration: 180, toValue: 0, useNativeDriver: true }).start(onHide);
    }, toast.duration ?? 2800);
    return () => clearTimeout(timer);
  }, [onHide, toast.duration, toast.visible, opacity]);

  if (!toast.visible) return null;

  const bg = toast.type === 'error' ? palette.errorBg : palette.cardSecondary;

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          backgroundColor: bg,
          borderColor: palette.border,
          opacity,
          top: insets.top + Spacing.sm,
        },
      ]}>
      <Text style={[styles.message, { color: palette.primary }]}>{toast.message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  message: { fontFamily: Typography.family.sans, fontSize: Typography.size.label, lineHeight: 18 },
  toast: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    left: Spacing.base,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    position: 'absolute',
    right: Spacing.base,
    zIndex: 100,
  },
});
