import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Spacing, Typography } from '@/constants/theme';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Meaning } from '@/types/dictionary';
import { getDefinitions } from '@/utils/dictionaryParsers';

interface DefinitionBlockProps {
  meaning: Meaning;
}

export default function DefinitionBlock({ meaning }: DefinitionBlockProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.block}>
      <Text style={[styles.part, { color: palette.primary }]}>DEFINITIONS {getDefinitions(meaning).length}</Text>
      {getDefinitions(meaning).map((item, index) => (
        <View key={`${item.definition}-${index}`} style={styles.item}>
          <Text style={[styles.definition, { color: palette.definition }]}><Text style={[styles.number, { color: palette.primary }]}>{index + 1}. </Text>{item.definition}</Text>
          {item.example ? <Text style={styles.example}>{`"${item.example}"`}</Text> : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: Spacing.sm, marginTop: Spacing.xl },
  part: { fontFamily: Typography.family.sans, fontSize: 14, fontWeight: '900' },
  item: { paddingRight: Spacing.base },
  definition: { fontFamily: Typography.family.sans, fontSize: Typography.size.body, lineHeight: 24 },
  example: { color: Colors.accent.primary, fontFamily: Typography.family.sans, fontSize: 14, lineHeight: 22 },
  number: { fontWeight: '900' },
});
