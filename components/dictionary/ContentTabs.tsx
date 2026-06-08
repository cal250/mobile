import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface ContentTabsProps {
  hasExample: boolean;
  selected: 'definition' | 'example';
  onSelect: (tab: 'definition' | 'example') => void;
}

export default function ContentTabs({ hasExample, selected, onSelect }: ContentTabsProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={[styles.row, { borderBottomColor: palette.border }]}>
      <Tab active={selected === 'definition'} label="Definition" onPress={() => onSelect('definition')} palette={palette} />
      {hasExample ? (
        <Tab active={selected === 'example'} label="Example" onPress={() => onSelect('example')} palette={palette} />
      ) : null}
    </View>
  );
}

function Tab({
  active,
  label,
  onPress,
  palette,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
  palette: ReturnType<typeof getDictionaryPalette>;
}) {
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={onPress} style={[styles.tab, active && { borderBottomColor: palette.accent }]}>
      <Text style={[styles.text, { color: active ? palette.primary : palette.tertiary, fontWeight: active ? '600' : '400' }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: { borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', gap: Spacing.xl },
  tab: { borderBottomColor: 'transparent', borderBottomWidth: 2, marginBottom: -StyleSheet.hairlineWidth, paddingVertical: Spacing.sm },
  text: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall },
});
