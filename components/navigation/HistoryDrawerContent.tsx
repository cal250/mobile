import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { DrawerContentScrollView, type DrawerContentComponentProps } from '@react-navigation/drawer';
import { DrawerActions } from '@react-navigation/native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HistoryRow from '@/components/dictionary/HistoryRow';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useConfirm } from '@/context/ConfirmContext';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import { useWordSearch } from '@/hooks/useWordSearch';
import { buildClearHistoryConfirm } from '@/utils/historyAlerts';

export default function HistoryDrawerContent(props: DrawerContentComponentProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const insets = useSafeAreaInsets();
  const { confirm } = useConfirm();
  const { clearAll, history, removeItem } = useSearchHistory();
  const { search } = useWordSearch();

  const selectWord = useCallback(async (word: string) => {
    props.navigation.dispatch(DrawerActions.closeDrawer());
    router.push('/');
    await search(word);
  }, [props.navigation, search]);

  const askClearAll = useCallback(() => {
    confirm(buildClearHistoryConfirm(clearAll));
  }, [clearAll, confirm]);

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.container, { paddingTop: insets.top + Spacing.base }]}
      keyboardShouldPersistTaps="handled">
      <Text style={[styles.brand, { color: palette.primary }]}>LexiTech</Text>
      <Text style={[styles.subtitle, { color: palette.secondary }]}>Search history</Text>
      <View style={[styles.rule, { backgroundColor: palette.highlight }]} />

      {history.length ? (
        history.map((item) => (
          <HistoryRow
            key={item.word}
            onPress={() => selectWord(item.word)}
            onRemove={() => removeItem(item.word)}
            word={item.word}
          />
        ))
      ) : (
        <Text style={[styles.empty, { color: palette.tertiary }]}>No searches yet.</Text>
      )}

      {history.length ? (
        <Pressable
          onPress={askClearAll}
          style={({ pressed }) => [styles.clear, pressed && styles.pressed]}>
          <Text style={[styles.clearText, { color: palette.error }]}>Clear all history</Text>
        </Pressable>
      ) : null}
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  brand: { fontFamily: Typography.family.display, fontSize: 24, letterSpacing: -0.2 },
  clear: { marginTop: Spacing.xl, minHeight: 44, justifyContent: 'center', paddingVertical: Spacing.md },
  clearText: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '600' },
  container: { paddingBottom: Spacing['3xl'], paddingHorizontal: Spacing.xl },
  empty: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, marginTop: Spacing.xl },
  pressed: { opacity: 0.6 },
  rule: { height: 1, marginBottom: Spacing.lg, marginTop: Spacing.md, width: 32 },
  subtitle: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, marginTop: Spacing.xs },
});
