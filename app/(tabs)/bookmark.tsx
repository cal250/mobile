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
  const openWord = useCallback(async (word: string) => {
    if (await search(word)) router.push('/');
  }, [search]);

  return (
    <TabScreen>
      <AppTopBar title="Saved" />
      <FlatList
        data={savedWords}
        keyExtractor={(item) => item.word}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.secondary }]}>
            No bookmarks. Tap the bookmark icon while reading a definition.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={[styles.row, { borderBottomColor: palette.border }]}>
            <TouchableOpacity activeOpacity={0.6} onPress={() => openWord(item.word)} style={styles.wordTap}>
              <Text style={[styles.word, { color: palette.primary }]}>{item.word}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.6} hitSlop={10} onPress={() => toggleWord(item.word)}>
              <Ionicons color={palette.primary} name="bookmark" size={18} />
            </TouchableOpacity>
          </View>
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
    marginTop: Spacing['2xl'],
  },
  row: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    paddingVertical: Spacing.md,
  },
  word: { fontFamily: Typography.family.sans, fontSize: Typography.size.body },
  wordTap: { flex: 1 },
});
