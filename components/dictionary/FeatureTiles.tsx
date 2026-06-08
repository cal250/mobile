import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

export default function FeatureTiles() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.row}>
      <Tile
        accent={palette.accentLight}
        icon="book-outline"
        palette={palette}
        subtitle="Browse meanings"
        title="Dictionary"
      />
      <Tile
        accent={palette.synonymChip}
        icon="sparkles-outline"
        palette={palette}
        subtitle="Learn new words"
        title="Discover"
      />
    </View>
  );
}

function Tile({
  accent,
  icon,
  palette,
  subtitle,
  title,
}: {
  accent: string;
  icon: keyof typeof Ionicons.glyphMap;
  palette: ReturnType<typeof getDictionaryPalette>;
  subtitle: string;
  title: string;
}) {
  return (
    <View style={[styles.tile, { backgroundColor: palette.card, borderColor: palette.border }, Shadows.subtle]}>
      <View style={[styles.iconWrap, { backgroundColor: accent }]}>
        <Ionicons color={palette.primary} name={icon} size={20} />
      </View>
      <Text style={[styles.title, { color: palette.primary }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: palette.secondary }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    alignItems: 'center',
    borderRadius: Radius.md,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  row: { flexDirection: 'row', gap: Spacing.md, marginTop: Spacing.xl },
  subtitle: { fontFamily: Typography.family.sans, fontSize: Typography.size.caption, marginTop: 2 },
  tile: {
    borderRadius: Radius.lg,
    borderWidth: 1,
    flex: 1,
    gap: Spacing.sm,
    minHeight: 100,
    padding: Spacing.md,
  },
  title: { fontFamily: Typography.family.sans, fontSize: Typography.size.label, fontWeight: '800' },
});
