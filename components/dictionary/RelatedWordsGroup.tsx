import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

type RelatedWordKind = 'synonym' | 'antonym';

interface RelatedWordsGroupProps {
  kind: RelatedWordKind;
  words: string[];
}

export default function RelatedWordsGroup({ kind, words }: RelatedWordsGroupProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  if (!words.length) return null;

  const isSynonym = kind === 'synonym';
  const title = isSynonym ? 'Synonyms' : 'Antonyms';
  const panelBg = isSynonym ? palette.synonymBg : palette.antonymBg;
  const chipBg = isSynonym ? palette.synonymChip : palette.antonymChip;
  const chipBorder = isSynonym ? palette.border : palette.borderStrong;

  return (
    <View style={[styles.panel, { backgroundColor: panelBg, borderColor: palette.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.accent }]}>{title}</Text>
        <View style={[styles.count, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={[styles.countText, { color: palette.secondary }]}>{words.length}</Text>
        </View>
      </View>

      <View style={styles.chips}>
        {words.map((word) => (
          <View
            key={word}
            style={[styles.chip, { backgroundColor: chipBg, borderColor: chipBorder }]}>
            <Text style={[styles.chipText, { color: palette.primary }]}>{word}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  chipText: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    fontWeight: '500',
    letterSpacing: 0.1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  count: {
    alignItems: 'center',
    borderRadius: Radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    justifyContent: 'center',
    minWidth: 26,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  countText: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.caption,
    fontWeight: '600',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  panel: {
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.base,
  },
  title: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.sectionHead,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});
