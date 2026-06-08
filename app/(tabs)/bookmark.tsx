import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';

import AppTopBar from '@/components/app/AppTopBar';
import TabScreen from '@/components/app/TabScreen';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useSavedWords } from '@/hooks/useSavedWords';
import { useWordSearch } from '@/hooks/useWordSearch';

export default function BookmarkScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const { refresh, savedWords, toggleWord } = useSavedWords();
  const { search } = useWordSearch();

  useFocusEffect(useCallback(() => { refresh(); }, [refresh]));
  const openWord = useCallback(async (word: string) => { if (await search(word)) router.push('/'); }, [search]);

  return (
    <TabScreen>
      <AppTopBar />
      <Text style={[styles.title, { color: palette.primary }]}>Bookmarks</Text>
      <FlatList data={savedWords} keyExtractor={(item) => item.word}
        ListEmptyComponent={<Text style={[styles.empty, { color: palette.secondary }]}>Tap the bookmark icon on a word to save it here.</Text>}
        renderItem={({ item }) => <View style={[styles.row, { backgroundColor: palette.card }]}><TouchableOpacity activeOpacity={0.75} onPress={() => openWord(item.word)} style={styles.wordWrap}><Text style={[styles.word, { color: palette.primary }]}>{item.word}</Text><Text style={[styles.meta, { color: palette.secondary }]}>Saved word</Text></TouchableOpacity><TouchableOpacity activeOpacity={0.75} onPress={() => toggleWord(item.word)}><Ionicons color={palette.primary} name="bookmark" size={22} /></TouchableOpacity></View>} />
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  empty: { fontFamily: Typography.family.sans, marginTop: Spacing.xl },
  meta: { fontFamily: Typography.family.sans, fontSize: 12, marginTop: Spacing.xs },
  row: { alignItems: 'center', borderRadius: 16, flexDirection: 'row', marginTop: Spacing.md, padding: Spacing.base },
  title: { fontFamily: Typography.family.display, fontSize: 26, marginTop: Spacing.xl },
  word: { fontFamily: Typography.family.sans, fontSize: 17, fontWeight: '800' },
  wordWrap: { flex: 1 },
});
