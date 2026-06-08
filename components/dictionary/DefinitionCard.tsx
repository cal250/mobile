import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface DefinitionCardProps {
  audioAvailable: boolean;
  body: string;
  isPlaying: boolean;
  onAudioPress: () => void;
}

export default function DefinitionCard(props: DefinitionCardProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={[styles.card, { backgroundColor: palette.card }]}>
      <Text style={[styles.body, { color: palette.primary }]}>{props.body}</Text>
      {props.audioAvailable ? <TouchableOpacity activeOpacity={0.8} onPress={props.onAudioPress} style={styles.play}>
        <Ionicons color="#FFFFFF" name={props.isPlaying ? 'pause' : 'play'} size={22} />
      </TouchableOpacity> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  body: { fontFamily: Typography.family.sans, fontSize: 16, lineHeight: 25 },
  card: { borderRadius: Radius.lg, minHeight: 206, padding: Spacing.lg, position: 'relative' },
  play: { alignItems: 'center', backgroundColor: Colors.ink.primary, borderRadius: Radius.full, bottom: Spacing.md, height: 44, justifyContent: 'center', position: 'absolute', right: Spacing.md, width: 44 },
});
