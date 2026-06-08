import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { Colors, Radius, Typography } from '@/constants/theme';

interface SearchButtonProps {
  isLoading: boolean;
  onPress: () => void;
}

export default function SearchButton({ isLoading, onPress }: SearchButtonProps) {
  return (
    <TouchableOpacity activeOpacity={0.75} disabled={isLoading} onPress={onPress} style={styles.button}>
      {isLoading ? <ActivityIndicator color={Colors.ink.inverted} /> : <Text style={styles.text}>Search</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: Colors.accent.primary,
    borderRadius: Radius.md,
    height: 50,
    justifyContent: 'center',
  },
  text: {
    color: Colors.ink.inverted,
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.button,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
