import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Definition, Meaning } from '@/types/dictionary';

interface WordDetailsBelowProps {
  definitions: Definition[];
  meaning?: Meaning;
}

export default function WordDetailsBelow({ definitions, meaning }: WordDetailsBelowProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const examples = definitions.map((item) => item.example).filter((item): item is string => Boolean(item));
  const synonyms = [...(meaning?.synonyms ?? []), ...definitions.flatMap((item) => item.synonyms ?? [])].slice(0, 10);
  const antonyms = [...(meaning?.antonyms ?? []), ...definitions.flatMap((item) => item.antonyms ?? [])].slice(0, 10);

  return (
    <View style={styles.wrap}>
      <Section color={palette.primary} title="More definitions" values={definitions.slice(1, 4).map((item) => item.definition)} />
      <Section color={Colors.accent.primary} title="Examples" values={examples.slice(0, 3)} />
      <ChipPanel bg={palette.synonymBg} chipBg={palette.synonymChip} color={palette.primary} title="Synonyms" values={synonyms} />
      <ChipPanel bg={palette.antonymBg} chipBg={palette.antonymChip} color={palette.primary} title="Antonyms" values={antonyms} />
    </View>
  );
}

function Section({ color, title, values }: { color: string; title: string; values: string[] }) {
  if (!values.length) return null;
  return <View style={styles.section}><Text style={styles.title}>{title}</Text>{values.map((value, index) => <Text key={`${title}-${index}-${value}`} style={[styles.value, { color }]}>{value}</Text>)}</View>;
}

function ChipPanel({ bg, chipBg, color, title, values }: { bg: string; chipBg: string; color: string; title: string; values: string[] }) {
  if (!values.length) return null;
  return <View style={[styles.panel, { backgroundColor: bg }]}><Text style={[styles.panelTitle, { color }]}>{title} <Text style={styles.count}>{values.length}</Text></Text><View style={styles.chips}>{values.map((value, index) => <Text key={`${title}-${index}-${value}`} style={[styles.chip, { backgroundColor: chipBg, color }]}>{value}</Text>)}</View></View>;
}

const styles = StyleSheet.create({
  chip: { borderRadius: 10, fontFamily: Typography.family.sans, fontSize: 12, fontWeight: '700', overflow: 'hidden', paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  count: { fontFamily: Typography.family.sans, fontSize: 13 },
  panel: { borderRadius: 18, gap: Spacing.md, marginTop: Spacing.xl, padding: Spacing.lg },
  panelTitle: { fontFamily: Typography.family.display, fontSize: 21 },
  section: { gap: Spacing.xs, marginTop: Spacing.xl },
  title: { color: Colors.ink.tertiary, fontFamily: Typography.family.sans, fontSize: 12, fontWeight: '800', textTransform: 'uppercase' },
  value: { fontFamily: Typography.family.sans, fontSize: 14, lineHeight: 22 },
  wrap: { paddingBottom: Spacing['3xl'] },
});
