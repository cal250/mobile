import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PressableIcon from '@/components/app/PressableIcon';
import { Colors, Spacing, Typography } from '@/constants/theme';

interface PhoneticAudioRowProps {
  audioAvailable: boolean;
  isPlaying: boolean;
  onAudioPress: () => void;
  phonetic: string;
}

export default function PhoneticAudioRow(props: PhoneticAudioRowProps) {
  if (!props.phonetic && !props.audioAvailable) return null;

  return (
    <View style={styles.row}>
      {props.phonetic ? <Text style={styles.phonetic}>{props.phonetic}</Text> : null}
      {props.audioAvailable ? (
        <PressableIcon color={Colors.accent.primary} name={props.isPlaying ? 'pause-circle' : 'volume-high'} onPress={props.onAudioPress} size={19} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  phonetic: { color: Colors.accent.primary, fontFamily: Typography.family.sans, fontSize: 14 },
  row: { alignItems: 'center', flexDirection: 'row', gap: Spacing.xs, marginTop: Spacing.xs },
});
