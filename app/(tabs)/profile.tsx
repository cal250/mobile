import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import AppTopBar from '@/components/app/AppTopBar';
import TabScreen from '@/components/app/TabScreen';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

export default function ProfileScreen() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <TabScreen>
      <AppTopBar />
      <View style={[styles.card, { backgroundColor: palette.card }]}>
        <Ionicons color={palette.primary} name="person-circle-outline" size={58} />
        <Text style={[styles.title, { color: palette.primary }]}>Reader Profile</Text>
        <Text style={[styles.copy, { color: palette.secondary }]}>Your personal dictionary space is ready for future learning stats.</Text>
      </View>
    </TabScreen>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', borderRadius: 22, gap: Spacing.sm, marginTop: Spacing['3xl'], padding: Spacing.xl },
  copy: { fontFamily: Typography.family.sans, fontSize: 14, textAlign: 'center' },
  title: { fontFamily: Typography.family.display, fontSize: 24 },
});
