import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Radius, Spacing } from '@/constants/theme';

interface AudioButtonProps {
  isPlaying: boolean;
  onPause: () => void;
  onPlay: () => void;
}

export default function AudioButton({ isPlaying, onPause, onPlay }: AudioButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      accessibilityLabel={isPlaying ? 'Pause pronunciation' : 'Play pronunciation'}
      onPress={isPlaying ? onPause : onPlay}
      style={styles.button}>
      <Ionicons color={Colors.audio.idle} name={isPlaying ? 'pause' : 'volume-high'} size={17} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: 'transparent',
    borderRadius: Radius.full,
    height: 24,
    justifyContent: 'center',
    marginLeft: Spacing.xs,
    width: 24,
  },
});
