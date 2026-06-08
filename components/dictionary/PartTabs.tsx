import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Radius, Typography } from '@/constants/theme';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { Meaning } from '@/types/dictionary';

interface PartTabsProps {
  meanings: Meaning[];
}

export default function PartTabs({ meanings }: PartTabsProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.tabs}>
      {meanings.map((meaning, index) => (
        <View key={`${meaning.partOfSpeech}-${index}`} style={[styles.tab, index === 0 && styles.active]}>
          <Text style={[styles.text, { backgroundColor: palette.bg }, index === 0 && styles.activeText]}>{meaning.partOfSpeech}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { alignSelf: 'flex-start', borderColor: Colors.accent.primary, borderRadius: Radius.sm, borderWidth: 1, flexDirection: 'row', marginTop: 24 },
  tab: { minWidth: 76, paddingHorizontal: 12, paddingVertical: 5 },
  active: { backgroundColor: Colors.accent.primary },
  text: { color: Colors.accent.primary, fontFamily: Typography.family.sans, fontSize: 13, textAlign: 'center' },
  activeText: { color: '#FFFFFF' },
});
