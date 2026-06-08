import React from 'react';
import { ActivityIndicator, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Radius, Spacing, Typography } from '@/constants/theme';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { useThemeMode } from '@/context/ThemeModeContext';
import { WORD_INPUT_MAX_LENGTH } from '@/utils/validation';
interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  isLoading?: boolean;
  onSubmit: () => void;
}

export default function SearchBar({ isLoading, value, onChangeText, onSubmit }: SearchBarProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  return (
    <View style={[styles.container, { backgroundColor: palette.field }]}>
      <Ionicons color={Colors.ink.tertiary} name="search" size={18} />
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={WORD_INPUT_MAX_LENGTH}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder="search here"
        placeholderTextColor={Colors.ink.tertiary}
        returnKeyType="search"
        style={[styles.input, { color: palette.primary }]}
        value={value}
      />
      <TouchableOpacity activeOpacity={0.75} disabled={isLoading} onPress={onSubmit} style={styles.action}>
        {isLoading ? <ActivityIndicator color={Colors.accent.primary} size="small" /> : <Ionicons color={Colors.accent.primary} name="arrow-forward" size={18} />}
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: Radius.lg,
    flexDirection: 'row',
    height: 42,
    paddingLeft: Spacing.md,
  },
  action: { alignItems: 'center', height: 42, justifyContent: 'center', width: 42 },
  input: { color: Colors.ink.primary, flex: 1, fontFamily: Typography.family.sans, fontSize: 14 },
});
