import React from 'react';
import { StyleSheet } from 'react-native';

import PressableIcon from '@/components/app/PressableIcon';
import { Colors, Radius, Spacing } from '@/constants/theme';

interface CardNextButtonProps {
  onPress: () => void;
}

export default function CardNextButton({ onPress }: CardNextButtonProps) {
  return (
    <PressableIcon color="#FFFFFF" name="arrow-forward" onPress={onPress} size={22} style={styles.button} />
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', backgroundColor: Colors.ink.primary, borderRadius: Radius.full, bottom: Spacing.md, height: 44, justifyContent: 'center', position: 'absolute', right: Spacing.md, width: 44 },
});
