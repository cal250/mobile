import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface DefinitionCardProps {
  body: string;
  count: number;
  index: number;
  onNext: () => void;
  showNext: boolean;
  tab: 'definition' | 'example';
}

export default function DefinitionCard(props: DefinitionCardProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const isExample = props.tab === 'example';

  return (
    <View style={styles.block}>
      <View style={styles.row}>
        <View style={[styles.rule, { backgroundColor: palette.highlight }]} />
        <View style={styles.copy}>
          <Text style={[styles.meta, { color: palette.tertiary }]}>
            {isExample ? 'Example' : 'Definition'} {props.index + 1}
            {props.count > 1 ? ` of ${props.count}` : ''}
          </Text>
          <Text
            style={[
              isExample ? styles.example : styles.body,
              { color: palette.primary },
            ]}>
            {isExample && props.body ? props.body : props.body}
          </Text>
        </View>
      </View>

      {props.showNext ? (
        <TouchableOpacity activeOpacity={0.6} onPress={props.onNext} style={styles.next}>
          <Text style={[styles.nextText, { color: palette.link }]}>
            View next {isExample ? 'example' : 'sense'}
          </Text>
          <Text style={[styles.nextMeta, { color: palette.tertiary }]}>
            {props.index + 2} of {props.count}
          </Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: Spacing.xl, marginTop: Spacing.sm },
  body: {
    fontFamily: Typography.family.body,
    fontSize: Typography.size.body,
    lineHeight: Typography.size.body * Typography.lineHeight.relaxed,
    marginTop: Spacing.sm,
  },
  copy: { flex: 1 },
  example: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.bodySmall,
    fontStyle: 'italic',
    lineHeight: Typography.size.bodySmall * Typography.lineHeight.relaxed,
    marginTop: Spacing.sm,
  },
  meta: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.sectionHead,
    fontWeight: '600',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  next: { gap: 2, paddingLeft: Spacing.md + 2 },
  nextMeta: { fontFamily: Typography.family.sans, fontSize: Typography.size.caption },
  nextText: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall, fontWeight: '500' },
  row: { flexDirection: 'row', gap: Spacing.md },
  rule: { borderRadius: 1, marginTop: 4, width: 2 },
});
