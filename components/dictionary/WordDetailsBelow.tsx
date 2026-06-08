import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import RelatedWordsGroup from '@/components/dictionary/RelatedWordsGroup';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Definition, Meaning } from '@/types/dictionary';
import { collectAntonyms, collectSynonyms } from '@/utils/dictionaryParsers';

interface WordDetailsBelowProps {
  definitions: Definition[];
  meaning?: Meaning;
}

export default function WordDetailsBelow({ definitions, meaning }: WordDetailsBelowProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const examples = definitions.map((item) => item.example).filter((item): item is string => Boolean(item));
  const synonyms = collectSynonyms(meaning, definitions);
  const antonyms = collectAntonyms(meaning, definitions);
  const moreDefs = definitions.slice(1, 4).map((item) => item.definition);

  const hasContent = moreDefs.length || examples.length || synonyms.length || antonyms.length;
  if (!hasContent) return null;

  return (
    <View style={[styles.wrap, { borderTopColor: palette.border }]}>
      <TextSection palette={palette} title="Related senses" values={moreDefs} />
      <TextSection italic palette={palette} title="In context" values={examples.slice(0, 3)} />

      {synonyms.length || antonyms.length ? (
        <View style={styles.related}>
          <RelatedWordsGroup kind="synonym" words={synonyms} />
          <RelatedWordsGroup kind="antonym" words={antonyms} />
        </View>
      ) : null}
    </View>
  );
}

function TextSection({
  italic,
  palette,
  title,
  values,
}: {
  italic?: boolean;
  palette: ReturnType<typeof getDictionaryPalette>;
  title: string;
  values: string[];
}) {
  if (!values.length) return null;

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: palette.accent }]}>{title}</Text>
      {values.map((value, index) => (
        <Text
          key={`${title}-${index}`}
          style={[styles.value, { color: palette.primary }, italic && styles.italic]}>
          {italic ? `"${value}"` : value}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  italic: { fontStyle: 'italic' },
  related: { gap: Spacing.md, marginTop: Spacing['2xl'] },
  section: { gap: Spacing.sm, marginTop: Spacing['2xl'] },
  title: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.sectionHead,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  value: {
    fontFamily: Typography.family.body,
    fontSize: Typography.size.bodySmall,
    lineHeight: 22,
  },
  wrap: {
    borderTopWidth: StyleSheet.hairlineWidth,
    marginTop: Spacing['3xl'],
    paddingBottom: Spacing['3xl'],
  },
});
