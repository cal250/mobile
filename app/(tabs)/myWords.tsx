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
  const openWord = useCallback(async (word: string) => { if (await search(word)) router.push('/'); }, [search]);

  return (
    <TabScreen>
      <AppTopBar />
      <Text style={[styles.title, { color: palette.primary }]}>My Words</Text>
      <FlatList data={savedWords} keyExtractor={(item) => item.word}
        ListEmptyComponent={<Text style={[styles.empty, { color: palette.secondary }]}>Saved words will appear here.</Text>}
        renderItem={({ item }) => <TouchableOpacity activeOpacity={0.75} onPress={() => openWord(item.word)} style={[styles.row, { backgroundColor: palette.card }]}><Text style={[styles.word, { color: palette.primary }]}>{item.word}</Text></TouchableOpacity>} />
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: Typography.family.sans, marginTop: Spacing.xl },
  row: { borderRadius: 16, marginTop: Spacing.md, padding: Spacing.base },
  title: { fontFamily: Typography.family.display, fontSize: 26, marginTop: Spacing.xl },
  word: { fontFamily: Typography.family.sans, fontSize: 16 },
});
