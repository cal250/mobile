import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing, Typography } from '@/constants/theme';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';

interface WordListsProps {
  antonyms: string[];
  synonyms: string[];
}

export default function WordLists({ antonyms, synonyms }: WordListsProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  if (!synonyms.length && !antonyms.length) return null;

  return (
    <View style={styles.row}>
      <List color={palette.secondary} title={`SYNONYMS ${synonyms.length}`} words={synonyms} />
      <List color={palette.secondary} title={`ANTONYMS ${antonyms.length}`} words={antonyms} />
    </View>
  );
}

function List({ color, title, words }: { color: string; title: string; words: string[] }) {
  return (
    <View style={styles.column}>
      <Text style={[styles.title, { color }]}>{title}</Text>
      {words.slice(0, 5).map((word, index) => <Text key={`${title}-${index}-${word}`} style={styles.word}>{word}</Text>)}
      {words.length > 5 ? <Text style={styles.word}>...</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Spacing.xl, marginTop: Spacing.xl },
  column: { flex: 1 },
  title: { color: Colors.ink.secondary, fontFamily: Typography.family.sans, fontSize: 14, fontWeight: '800', marginBottom: Spacing.xs },
  word: { color: Colors.accent.primary, fontFamily: Typography.family.sans, fontSize: 15, lineHeight: 23 },
});
