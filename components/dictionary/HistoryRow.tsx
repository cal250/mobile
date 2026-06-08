import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useConfirm } from '@/context/ConfirmContext';
import { useThemeMode } from '@/context/ThemeModeContext';
import { buildRemoveHistoryItemConfirm } from '@/utils/historyAlerts';

interface HistoryRowProps {
  onPress: () => void;
  onRemove: () => void | Promise<void>;
  showArrow?: boolean;
  word: string;
}

export default function HistoryRow({ onPress, onRemove, showArrow = false, word }: HistoryRowProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const { confirm } = useConfirm();

  const askRemove = useCallback(() => {
    confirm(buildRemoveHistoryItemConfirm(word, onRemove));
  }, [confirm, onRemove, word]);

  return (
    <View style={[styles.row, { borderBottomColor: palette.border }]}>
      <Pressable onPress={onPress} style={({ pressed }) => [styles.wordTap, pressed && styles.pressed]}>
        <Text style={[styles.word, { color: palette.primary }]}>{word}</Text>
        {showArrow ? <Text style={[styles.arrow, { color: palette.tertiary }]}>→</Text> : null}
      </Pressable>
      <Pressable
        accessibilityLabel={`Remove ${word} from history`}
        hitSlop={12}
        onPress={askRemove}
        style={({ pressed }) => [styles.remove, pressed && styles.pressed]}>
        <Ionicons color={palette.tertiary} name="close-circle-outline" size={22} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  arrow: { fontFamily: Typography.family.sans, fontSize: 15 },
  pressed: { opacity: 0.6 },
  remove: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 44,
  },
  row: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    paddingVertical: Spacing.xs,
  },
  word: {
    flex: 1,
    fontFamily: Typography.family.body,
    fontSize: Typography.size.bodySmall,
  },
  wordTap: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: Spacing.sm,
    minHeight: 44,
    paddingRight: Spacing.sm,
  },
});
