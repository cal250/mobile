import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface AppTopBarProps {
  onMenuPress?: () => void;
}

export default function AppTopBar({ onMenuPress }: AppTopBarProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.row}>
      <TouchableOpacity activeOpacity={0.75} onPress={onMenuPress} style={styles.icon}>
        <Ionicons color={palette.primary} name="menu" size={22} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: palette.primary }]}>LexiDefine</Text>
      <View style={styles.icon}><Ionicons color={palette.primary} name="notifications-outline" size={21} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { alignItems: 'center', height: 40, justifyContent: 'center', width: 40 },
  row: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  title: { fontFamily: Typography.family.sans, fontSize: 15, fontWeight: '800' },
});
