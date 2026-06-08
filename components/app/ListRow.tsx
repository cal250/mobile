import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface ListRowProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
  value?: string;
}

export default function ListRow({ icon, label, onPress, value }: ListRowProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.row, { borderBottomColor: palette.border }]}>
      <Ionicons color={palette.secondary} name={icon} size={18} />
      <Text style={[styles.label, { color: palette.primary }]}>{label}</Text>
      {value ? <Text style={[styles.value, { color: palette.tertiary }]}>{value}</Text> : null}
      {onPress ? <Ionicons color={palette.tertiary} name="chevron-forward" size={14} /> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  label: { flex: 1, fontFamily: Typography.family.sans, fontSize: Typography.size.body },
  row: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: Spacing.md,
    minHeight: 52,
    paddingVertical: Spacing.md,
  },
  value: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, textTransform: 'capitalize' },
});
