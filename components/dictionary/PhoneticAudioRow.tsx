import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface PhoneticAudioRowProps {
  audioAvailable: boolean;
  isPlaying: boolean;
  onAudioPress: () => void;
  phonetic: string;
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
        <TouchableOpacity
          activeOpacity={0.6}
          hitSlop={8}
          onPress={props.onAudioPress}
          style={[styles.audio, { backgroundColor: palette.audioBg }]}>
          <Ionicons
            color={palette.primary}
            name={props.isPlaying ? 'stop' : 'volume-medium'}
            size={15}
          />
        </TouchableOpacity>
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
  phonetic: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.phonetic,
    letterSpacing: 0.2,
  },
  row: { alignItems: 'center', flexDirection: 'row', gap: Spacing.md },
});
