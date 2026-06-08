import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';

import AppTopBar from '@/components/app/AppTopBar';
import ListRow from '@/components/app/ListRow';
import TabScreen from '@/components/app/TabScreen';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { useSearchHistory } from '@/hooks/useSearchHistory';

export default function MoreScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const { clearAll, history } = useSearchHistory();

  return (
    <TabScreen>
      <AppTopBar leftIcon="chevron-back" onMenuPress={() => router.push('/')} />
      <Text style={[styles.title, { color: palette.primary }]}>Settings</Text>
      <ListRow icon={themeMode === 'dark' ? 'moon' : 'sunny'} label="Current theme" value={themeMode} />
      <ListRow icon="trash-outline" label="Clear history" onPress={clearAll} value={`${history.length} words`} />
      <Text style={[styles.subhead, { color: palette.secondary }]}>History</Text>
      <FlatList data={history.slice(0, 12)} keyExtractor={(item) => item.word}
        renderItem={({ item }) => <Text style={[styles.history, { color: palette.primary }]}>{item.word}</Text>} />
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  history: { fontFamily: Typography.family.sans, fontSize: 15, paddingVertical: Spacing.xs },
  subhead: { fontFamily: Typography.family.sans, fontSize: 13, marginTop: Spacing.xl },
  title: { fontFamily: Typography.family.display, fontSize: 26, marginTop: Spacing.xl },
});
