import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';

const icons = {
  index: 'home',
  myWords: 'heart-outline',
  profile: 'person-outline',
  more: 'grid-outline',
} as const;

export default function TabLayout() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: themeMode === 'dark' ? '#FFFFFF' : '#111111',
      tabBarInactiveTintColor: palette.secondary,
      tabBarStyle: { backgroundColor: palette.card, borderTopColor: 'transparent', height: 74 },
      tabBarIcon: ({ color, size }) => <Ionicons color={color} name={icons[route.name as keyof typeof icons]} size={size} />,
    })}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="myWords" options={{ title: 'My Words' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
    </Tabs>
  );
}
