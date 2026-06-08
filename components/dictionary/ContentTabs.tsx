import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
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
    <View style={[styles.wrap, { backgroundColor: palette.tab }]}>
      <TouchableOpacity activeOpacity={0.75} onPress={() => onSelect('definition')} style={[styles.tab, selected === 'definition' && styles.active]}>
        <Text style={[styles.text, selected === 'definition' && styles.activeText]}>Definition</Text>
      </TouchableOpacity>
      {hasExample ? <TouchableOpacity activeOpacity={0.75} onPress={() => onSelect('example')} style={[styles.tab, selected === 'example' && styles.active]}>
        <Text style={[styles.text, selected === 'example' && styles.activeText]}>Example</Text>
      </TouchableOpacity> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  active: { backgroundColor: '#050505' },
  activeText: { color: '#FFFFFF' },
  tab: { borderRadius: Radius.full, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
  text: { color: '#B9B9B9', fontFamily: Typography.family.sans, fontSize: 13 },
  wrap: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: Radius.full, flexDirection: 'row', marginVertical: Spacing.base },
});
