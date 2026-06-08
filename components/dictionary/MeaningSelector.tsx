import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Meaning } from '@/types/dictionary';

interface MeaningSelectorProps {
  meanings: Meaning[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export default function MeaningSelector({ meanings, selectedIndex, onSelect }: MeaningSelectorProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.row}>
      {meanings.map((meaning, index) => (
        <TouchableOpacity key={`${meaning.partOfSpeech}-${index}`} activeOpacity={0.75}
          onPress={() => onSelect(index)} style={[styles.pill, { backgroundColor: palette.tab }, selectedIndex === index && styles.active]}>
          <Text style={[styles.text, selectedIndex === index && styles.activeText]}>{meaning.partOfSpeech}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  active: { backgroundColor: '#050505' },
  activeText: { color: '#FFFFFF' },
  pill: { borderRadius: Radius.full, paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
  row: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.lg },
  text: { color: Colors.ink.tertiary, fontFamily: Typography.family.sans, fontSize: 13, fontWeight: '700' },
});
