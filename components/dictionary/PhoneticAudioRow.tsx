import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import type { AudioPlaybackState } from '@/hooks/useAudio';

interface PhoneticAudioRowProps {
  audioAvailable: boolean;
  audioState: AudioPlaybackState;
  onAudioPress: () => void;
  onAudioStop: () => void;
  phonetic: string;
  showStop: boolean;
}

function audioIcon(state: AudioPlaybackState): keyof typeof Ionicons.glyphMap {
  if (state === 'playing') return 'pause';
  if (state === 'paused') return 'play';
  return 'volume-medium';
}

function audioLabel(state: AudioPlaybackState): string {
  if (state === 'playing') return 'Pause pronunciation';
  if (state === 'paused') return 'Resume pronunciation';
  return 'Play pronunciation';
}

export default function PhoneticAudioRow(props: PhoneticAudioRowProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  if (!props.phonetic && !props.audioAvailable) return null;

  return (
    <View style={styles.row}>
      {props.phonetic ? (
        <Text style={[styles.phonetic, { color: palette.secondary }]}>{props.phonetic}</Text>
      ) : null}
      {props.audioAvailable ? (
        <View style={styles.controls}>
          <TouchableOpacity
            accessibilityLabel={audioLabel(props.audioState)}
            activeOpacity={0.6}
            hitSlop={8}
            onPress={props.onAudioPress}
            style={[styles.audio, { backgroundColor: palette.audioBg }]}>
            <Ionicons color={palette.primary} name={audioIcon(props.audioState)} size={15} />
          </TouchableOpacity>
          {props.showStop ? (
            <TouchableOpacity
              accessibilityLabel="Stop pronunciation"
              activeOpacity={0.6}
              hitSlop={8}
              onPress={props.onAudioStop}
              style={[styles.stop, { backgroundColor: palette.audioBg }]}>
              <Ionicons color={palette.secondary} name="stop" size={13} />
            </TouchableOpacity>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  audio: {
    alignItems: 'center',
    borderRadius: Radius.full,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  controls: { alignItems: 'center', flexDirection: 'row', gap: Spacing.sm },
  phonetic: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.phonetic,
    letterSpacing: 0.2,
  },
  row: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
  stop: {
    alignItems: 'center',
    borderRadius: Radius.full,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
});
