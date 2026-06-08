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
    <TouchableOpacity activeOpacity={0.75} onPress={onPress} style={[styles.row, { backgroundColor: palette.card }]}>
      <Ionicons color={palette.primary} name={icon} size={20} />
      <Text style={[styles.label, { color: palette.primary }]}>{label}</Text>
      {value ? <Text style={[styles.value, { color: palette.secondary }]}>{value}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  label: { flex: 1, fontFamily: Typography.family.sans, fontSize: 15 },
  row: { alignItems: 'center', borderRadius: 16, flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.md, padding: Spacing.base },
  value: { fontFamily: Typography.family.sans, fontSize: 13 },
});
