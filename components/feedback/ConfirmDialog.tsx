import React, { useCallback, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { ConfirmRequest } from '@/context/ConfirmContext';

interface ConfirmDialogProps {
  onClose: () => void;
  request: ConfirmRequest | null;
}

export default function ConfirmDialog({ onClose, request }: ConfirmDialogProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const [busy, setBusy] = useState(false);

  const handleConfirm = useCallback(async () => {
    if (!request || busy) return;
    setBusy(true);
    try {
      await request.onConfirm();
      onClose();
    } finally {
      setBusy(false);
    }
  }, [busy, onClose, request]);

  const handleClose = useCallback(() => {
    if (busy) return;
    onClose();
  }, [busy, onClose]);

  if (!request) return null;

  const confirmColor = request.destructive ? palette.error : palette.primary;

  return (
    <Modal animationType="fade" onRequestClose={handleClose} transparent visible>
      <View style={styles.root}>
        <Pressable onPress={handleClose} style={[styles.overlay, { backgroundColor: palette.overlay }]} />
        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <Text style={[styles.title, { color: palette.primary }]}>{request.title}</Text>
          <Text style={[styles.message, { color: palette.secondary }]}>{request.message}</Text>
          <View style={styles.actions}>
            <TouchableOpacity
              activeOpacity={0.6}
              disabled={busy}
              onPress={handleClose}
              style={[styles.button, styles.cancelButton, { borderColor: palette.border }]}>
              <Text style={[styles.cancelLabel, { color: palette.secondary }]}>
                {request.cancelLabel ?? 'Cancel'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.6}
              disabled={busy}
              onPress={handleConfirm}
              style={[styles.button, { backgroundColor: request.destructive ? palette.errorBg : palette.cardSecondary }]}>
              <Text style={[styles.confirmLabel, { color: confirmColor }]}>
                {request.confirmLabel ?? 'Confirm'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.xl },
  button: {
    alignItems: 'center',
    borderRadius: Radius.md,
    flex: 1,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  cancelButton: { borderWidth: StyleSheet.hairlineWidth },
  cancelLabel: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '500' },
  card: {
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    marginHorizontal: Spacing.xl,
    maxWidth: 360,
    padding: Spacing.xl,
    width: '100%',
  },
  confirmLabel: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '600' },
  message: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    lineHeight: 22,
    marginTop: Spacing.sm,
  },
  overlay: { ...StyleSheet.absoluteFillObject },
  root: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.base,
  },
  title: {
    fontFamily: Typography.family.display,
    fontSize: 22,
    letterSpacing: -0.2,
  },
});
