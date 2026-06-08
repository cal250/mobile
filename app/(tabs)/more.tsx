import React, { useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import AppTopBar from '@/components/app/AppTopBar';
import SettingsDropdown from '@/components/app/SettingsDropdown';
import HistoryRow from '@/components/dictionary/HistoryRow';
import TabScreen from '@/components/app/TabScreen';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useAppSettings } from '@/context/AppSettingsContext';
import { useConfirm } from '@/context/ConfirmContext';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useSearchHistory } from '@/hooks/useSearchHistory';
import { useWordSearch } from '@/hooks/useWordSearch';
import { buildClearHistoryConfirm } from '@/utils/historyAlerts';

export default function MoreScreen() {
  const { themeMode, setThemeMode } = useThemeMode();
  const { manualSearchEnabled, setManualSearchEnabled } = useAppSettings();
  const palette = getDictionaryPalette(themeMode);
  const { confirm } = useConfirm();
  const { clearAll, history, removeItem } = useSearchHistory();
  const { search } = useWordSearch();

  const askClearAll = useCallback(() => {
    confirm(buildClearHistoryConfirm(clearAll));
  }, [clearAll, confirm]);

  return (
    <TabScreen>
      <AppTopBar leftIcon="chevron-back" onMenuPress={() => router.push('/')} showMenu title="Settings" />
      <Text style={[styles.heading, { color: palette.primary }]}>Preferences</Text>

      <View style={styles.group}>
        <SettingsDropdown
          icon={themeMode === 'dark' ? 'moon-outline' : 'sunny-outline'}
          label="Appearance"
          onSelect={(value) => setThemeMode(value as 'light' | 'dark')}
          options={[
            { label: 'Light', value: 'light' },
            { label: 'Dark', value: 'dark' },
          ]}
          value={themeMode}
        />
        <SettingsDropdown
          icon="search-outline"
          label="Manual search button"
          onSelect={(value) => setManualSearchEnabled(value === 'on')}
          options={[
            { label: 'On', value: 'on' },
            { label: 'Off', value: 'off' },
          ]}
          value={manualSearchEnabled ? 'on' : 'off'}
        />
      </View>

      <Text style={[styles.section, { color: palette.tertiary }]}>Data</Text>
      <Pressable
        onPress={askClearAll}
        style={({ pressed }) => [
          styles.action,
          { borderBottomColor: palette.border },
          pressed && styles.pressed,
        ]}>
        <Ionicons color={palette.secondary} name="trash-outline" size={18} />
        <Text style={[styles.actionLabel, { color: palette.primary }]}>Clear all history</Text>
        <Text style={[styles.actionValue, { color: palette.tertiary }]}>{history.length}</Text>
      </Pressable>

      {history.length ? (
        <>
          <Text style={[styles.section, { color: palette.tertiary }]}>Recent</Text>
          <FlatList
            data={history.slice(0, 10)}
            keyExtractor={(item) => item.word}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <HistoryRow
                onPress={async () => {
                  if (await search(item.word)) router.push('/');
                }}
                onRemove={() => removeItem(item.word)}
                word={item.word}
              />
            )}
          />
        </>
      ) : null}
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  action: {
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: Spacing.md,
    minHeight: 52,
    paddingVertical: Spacing.md,
  },
  actionLabel: { flex: 1, fontFamily: Typography.family.sans, fontSize: Typography.size.body },
  actionValue: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall },
  group: { marginTop: Spacing.lg },
  heading: { fontFamily: Typography.family.display, fontSize: 28, marginTop: Spacing.lg },
  pressed: { opacity: 0.6 },
  section: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.caption,
    fontWeight: '600',
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
    marginTop: Spacing['2xl'],
    textTransform: 'uppercase',
  },
});
