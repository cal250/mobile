import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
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
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {meanings.map((meaning, index) => {
          const active = selectedIndex === index;
          return (
            <TouchableOpacity
              key={`${meaning.partOfSpeech}-${index}`}
              activeOpacity={0.6}
              onPress={() => onSelect(index)}
              style={[styles.tab, active && { borderBottomColor: palette.accent }]}>
              <Text style={[styles.label, { color: active ? palette.primary : palette.tertiary }]}>
                {meaning.partOfSpeech}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.label,
    fontWeight: '500',
    textTransform: 'lowercase',
  },
  row: { flexDirection: 'row', gap: Spacing.xl },
  tab: {
    borderBottomColor: 'transparent',
    borderBottomWidth: 2,
    paddingBottom: Spacing.sm,
    paddingTop: Spacing.xs,
  },
});
