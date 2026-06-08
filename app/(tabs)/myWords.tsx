import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { router, useFocusEffect } from 'expo-router';

import AppTopBar from '@/components/app/AppTopBar';
import TabScreen from '@/components/app/TabScreen';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useSavedWords } from '@/hooks/useSavedWords';
import { useWordSearch } from '@/hooks/useWordSearch';

export default function MyWordsScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const { refresh, savedWords } = useSavedWords();
  const { search } = useWordSearch();

  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  const openWord = useCallback(async (word: string) => {
    if (await search(word)) router.push('/');
  }, [search]);

  return (
    <TabScreen>
      <AppTopBar title="Library" />
      <Text style={[styles.meta, { color: palette.secondary }]}>
        {savedWords.length ? `${savedWords.length} entries` : 'Your personal word collection'}
      </Text>

      <FlatList
        data={savedWords}
        keyExtractor={(item) => item.word}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.tertiary }]}>
            Words you bookmark will be kept here for quick reference.
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => openWord(item.word)}
            style={[styles.row, { borderBottomColor: palette.border }]}>
            <Text style={[styles.word, { color: palette.primary }]}>{item.word}</Text>
          </TouchableOpacity>
        )}
      />
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  empty: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    lineHeight: 22,
    marginTop: Spacing['3xl'],
  },
  meta: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    marginBottom: Spacing.lg,
    marginTop: Spacing.sm,
  },
  row: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingVertical: Spacing.md,
  },
  word: { fontFamily: Typography.family.body, fontSize: Typography.size.bodySmall },
});
