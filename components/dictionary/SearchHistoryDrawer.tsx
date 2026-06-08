import React from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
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

  return (
    <Modal animationType="fade" transparent visible={props.visible}>
      <TouchableOpacity activeOpacity={1} onPress={props.onClose} style={styles.overlay}>
        <View style={[styles.panel, { backgroundColor: palette.card }]}>
          <View style={styles.header}><Text style={[styles.title, { color: palette.primary }]}>Recent Searches</Text><Ionicons color={palette.secondary} name="time-outline" size={20} /></View>
          <FlatList data={props.history} keyExtractor={(item) => item.word}
            ListEmptyComponent={<Text style={[styles.empty, { color: palette.secondary }]}>No searched words yet.</Text>}
            renderItem={({ item }) => <TouchableOpacity activeOpacity={0.75} onPress={() => props.onSelect(item)} style={[styles.row, { backgroundColor: palette.bg }]}><View><Text style={[styles.word, { color: palette.primary }]}>{item.word}  <Ionicons color={palette.primary} name="volume-high-outline" size={13} /></Text><Text style={[styles.meta, { color: palette.secondary }]}>Tap to search again</Text></View><Ionicons color={palette.secondary} name="arrow-forward" size={18} /></TouchableOpacity>} />
          {props.history.length ? <TouchableOpacity activeOpacity={0.75} onPress={props.onClear} style={styles.clear}><Text style={styles.clearText}>Clear history</Text></TouchableOpacity> : null}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  clear: { paddingVertical: Spacing.base },
  clearText: { color: Colors.error, fontFamily: Typography.family.sans, fontWeight: '700' },
  empty: { fontFamily: Typography.family.sans, marginTop: Spacing.xl },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.lg },
  overlay: { backgroundColor: Colors.bg.overlay, flex: 1 },
  meta: { fontFamily: Typography.family.sans, fontSize: 12, marginTop: Spacing.xs },
  panel: { borderBottomRightRadius: 28, borderTopRightRadius: 28, flex: 1, padding: Spacing.xl, width: 318 },
  row: { alignItems: 'center', borderRadius: Radius.md, flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.md, padding: Spacing.md },
  title: { fontFamily: Typography.family.display, fontSize: 24 },
  word: { fontFamily: Typography.family.sans, fontSize: 16 },
});
