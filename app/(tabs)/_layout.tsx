import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';

const icons = {
  index: 'home',
  myWords: 'heart-outline',
  bookmark: 'bookmark-outline',
  more: 'settings-outline',
} as const;

export default function TabLayout() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: themeMode === 'dark' ? '#FFFFFF' : '#111111',
      tabBarInactiveTintColor: palette.secondary,
      tabBarLabelStyle: { fontSize: 11, marginTop: 2 },
      tabBarStyle: {
        backgroundColor: palette.card,
        borderTopColor: 'transparent',
        elevation: 10,
        height: 78,
        paddingBottom: 12,
        paddingTop: 8,
      },
      tabBarIcon: ({ color, size }) => <Ionicons color={color} name={icons[route.name as keyof typeof icons]} size={size} />,
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="myWords" options={{ title: 'My Words' }} />
      <Tabs.Screen name="bookmark" options={{ title: 'Bookmark' }} />
      <Tabs.Screen name="more" options={{ title: 'Settings' }} />
    </Tabs>
  );
}
