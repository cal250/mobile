import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import PressableIcon from '@/components/app/PressableIcon';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Typography, Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface AppTopBarProps {
  leftIcon?: keyof typeof Ionicons.glyphMap;
  onMenuPress?: () => void;
}

export default function AppTopBar({ leftIcon = 'menu', onMenuPress }: AppTopBarProps) {
  const { themeMode, toggleTheme } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.row}>
      <PressableIcon color={palette.primary} name={leftIcon} onPress={onMenuPress} style={styles.icon} />
      <Text style={[styles.title, { color: palette.primary }]}>LexiDefine</Text>
      <PressableIcon color={palette.primary} name={themeMode === 'dark' ? 'moon' : 'sunny'} onPress={toggleTheme} size={21} style={[styles.icon, { backgroundColor: palette.field }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { alignItems: 'center', borderRadius: 20, height: 40, justifyContent: 'center', width: 40 },
  row: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.sm },
  title: { fontFamily: Typography.family.sans, fontSize: 15, fontWeight: '800' },
});
