import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import CardNextButton from '@/components/dictionary/CardNextButton';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface DefinitionCardProps {
  body: string;
  count: number;
  index: number;
  onNext: () => void;
  showNext: boolean;
}

export default function DefinitionCard(props: DefinitionCardProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={[styles.card, { backgroundColor: palette.card }]}>
      <Text style={[styles.kicker, { color: palette.secondary }]}>DEFINITION {props.index + 1} OF {props.count}</Text>
      <Text style={[styles.body, { color: palette.primary }]}>{props.body}</Text>
      {props.showNext ? <CardNextButton onPress={props.onNext} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  body: { fontFamily: Typography.family.sans, fontSize: 16, lineHeight: 26 },
  card: {
    borderRadius: Radius.lg,
    elevation: 3,
    minHeight: 220,
    padding: Spacing.lg,
    paddingBottom: 68,
    position: 'relative',
  },
  kicker: { fontFamily: Typography.family.sans, fontSize: 12, fontWeight: '900', marginBottom: Spacing.sm },
});
