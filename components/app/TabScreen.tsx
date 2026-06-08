import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

export default function TabScreen({ children }: React.PropsWithChildren) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <SafeAreaView style={{ backgroundColor: palette.bg, flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.base }}>
      {children}
    </SafeAreaView>
  );
}
