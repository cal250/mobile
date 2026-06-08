import React from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { SearchHistoryItem } from '@/types/dictionary';

interface SearchHistoryDrawerProps {
  history: SearchHistoryItem[];
  onClear: () => void;
  onClose: () => void;
  onSelect: (item: SearchHistoryItem) => void;
  visible: boolean;
}

export default function SearchHistoryDrawer(props: SearchHistoryDrawerProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const insets = useSafeAreaInsets();

  return (
    <Modal animationType="slide" transparent visible={props.visible}>
      <View style={styles.modal}>
        <Pressable onPress={props.onClose} style={[styles.overlay, { backgroundColor: palette.overlay }]} />
        <View style={[styles.sheet, { backgroundColor: palette.card, paddingBottom: insets.bottom + Spacing.base }, Shadows.subtle]}>
          <View style={styles.handleRow}>
            <View style={[styles.handle, { backgroundColor: palette.borderStrong }]} />
          </View>

          <View style={styles.header}>
            <Text style={[styles.title, { color: palette.primary }]}>History</Text>
            {props.history.length ? (
              <TouchableOpacity activeOpacity={0.6} onPress={props.onClear}>
                <Text style={[styles.clear, { color: palette.link }]}>Clear all</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <FlatList
            data={props.history}
            keyExtractor={(item) => item.word}
            ListEmptyComponent={
              <Text style={[styles.empty, { color: palette.tertiary }]}>No searches yet.</Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => props.onSelect(item)}
                style={[styles.row, { borderBottomColor: palette.border }]}>
                <Text style={[styles.word, { color: palette.primary }]}>{item.word}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  clear: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '500' },
  empty: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    paddingVertical: Spacing['2xl'],
    textAlign: 'center',
  },
  handle: { borderRadius: Radius.full, height: 4, width: 32 },
  handleRow: { alignItems: 'center', paddingVertical: Spacing.sm },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  modal: { flex: 1, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject },
  row: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  sheet: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    bottom: 0,
    left: 0,
    maxHeight: '68%',
    position: 'absolute',
    right: 0,
  },
  title: {
    fontFamily: Typography.family.display,
    fontSize: 24,
    letterSpacing: -0.2,
  },
  word: { fontFamily: Typography.family.body, fontSize: Typography.size.bodySmall },
});
