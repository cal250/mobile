import React from 'react';
import { StyleSheet, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface CardDotsProps {
  count: number;
  index: number;
}

export default function CardDots({ count, index }: CardDotsProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  if (count <= 1) return null;

  return (
    <View style={styles.row}>
      {Array.from({ length: count }).map((_, itemIndex) => (
        <View
          key={itemIndex}
          style={[
            styles.dot,
            { backgroundColor: itemIndex === index ? palette.accent : palette.border },
            itemIndex === index && styles.active,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  active: { width: 18 },
  dot: { borderRadius: 4, height: 6, width: 6 },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
});
