import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  title?: string;
}

export default function ErrorBanner({ message, onRetry, title = 'Something went wrong' }: ErrorBannerProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={[styles.banner, { borderLeftColor: palette.error, backgroundColor: palette.errorBg }]}>
      <Text style={[styles.title, { color: palette.error }]}>{title}</Text>
      <Text style={[styles.message, { color: palette.secondary }]}>{message}</Text>
      {onRetry ? (
        <TouchableOpacity activeOpacity={0.6} onPress={onRetry}>
          <Text style={[styles.retry, { color: palette.link }]}>Try again</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderLeftWidth: 2,
    gap: Spacing.xs,
    marginTop: Spacing.lg,
    paddingLeft: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  message: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, lineHeight: 20 },
  retry: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '500', marginTop: Spacing.xs },
  title: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '600' },
});
