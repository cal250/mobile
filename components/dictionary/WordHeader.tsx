import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import AudioButton from '@/components/dictionary/AudioButton';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';

interface WordHeaderProps {
  audioAvailable: boolean;
  isPlaying: boolean;
  onPause: () => void;
  onPlay: () => void;
  onStop: () => void;
  phonetic: string;
  showStop: boolean;
  word: string;
}

export default function WordHeader(props: WordHeaderProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <Text style={[styles.word, { color: palette.primary }]}>{props.word}</Text>
      </View>
      <View style={styles.phoneticRow}>
        {props.phonetic ? <Text style={styles.phonetic}>{props.phonetic}</Text> : null}
        {props.audioAvailable ? <AudioButton isPlaying={props.isPlaying} onPause={props.onPause} onPlay={props.onPlay} /> : null}
        {props.showStop ? <TouchableOpacity activeOpacity={0.75} onPress={props.onStop}><Ionicons color={Colors.accent.primary} name="stop" size={16} /></TouchableOpacity> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Spacing.base },
  titleRow: { alignItems: 'center', flexDirection: 'row' },
  word: { color: Colors.ink.primary, flex: 1, fontFamily: Typography.family.display, fontSize: Typography.size.wordTitle },
  phonetic: { color: Colors.accent.primary, fontFamily: Typography.family.sans, fontSize: Typography.size.phonetic },
  phoneticRow: { alignItems: 'center', flexDirection: 'row', marginTop: -2 },
  stopButton: { alignItems: 'center', borderColor: Colors.border.medium, borderRadius: Radius.full, borderWidth: 1, height: 36, justifyContent: 'center', marginLeft: Spacing.sm, width: 36 },
});
