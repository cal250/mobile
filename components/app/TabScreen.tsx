import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

export default function TabScreen({ children }: React.PropsWithChildren) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: palette.bg }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: Spacing['3xl'] },
  screen: { flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.sm },
});
