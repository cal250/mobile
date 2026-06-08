import React from 'react';
import { StyleSheet } from 'react-native';

import PressableIcon from '@/components/app/PressableIcon';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Shadows, Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface CardNextButtonProps {
  onPress: () => void;
}

export default function CardNextButton({ onPress }: CardNextButtonProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <PressableIcon
      color="#F5F0E8"
      name="arrow-forward"
      onPress={onPress}
      size={20}
      style={[styles.button, { backgroundColor: palette.accent }, Shadows.subtle]}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: Radius.full,
    bottom: Spacing.md,
    height: 44,
    justifyContent: 'center',
    position: 'absolute',
    right: Spacing.md,
    width: 44,
  },
});
