import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';

const icons = {
  index: 'search-outline',
  myWords: 'library-outline',
  bookmark: 'bookmark-outline',
  more: 'options-outline',
} as const;

export default function TabLayout() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: palette.tabActive,
        tabBarInactiveTintColor: palette.tertiary,
        tabBarLabelStyle: styles.label,
        tabBarStyle: {
          backgroundColor: palette.bg,
          borderTopColor: palette.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          elevation: 0,
          height: Platform.OS === 'ios' ? 84 : 62,
          paddingBottom: Platform.OS === 'ios' ? 26 : 10,
          paddingTop: 10,
          shadowOpacity: 0,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons color={color} name={icons[route.name as keyof typeof icons]} size={size - 2} />
        ),
      })}>
      <Tabs.Screen name="index" options={{ title: 'Look up' }} />
      <Tabs.Screen name="myWords" options={{ title: 'Library' }} />
      <Tabs.Screen name="bookmark" options={{ title: 'Saved' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 10, fontWeight: '500', letterSpacing: 0.3, marginTop: 2 },
});
