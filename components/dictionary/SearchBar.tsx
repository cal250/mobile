import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Shadows, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';
import { WORD_INPUT_MAX_LENGTH } from '@/utils/validation';

interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  isLoading?: boolean;
  onSubmit: () => void;
  showSearchButton?: boolean;
}

export default function SearchBar({
  isLoading,
  showSearchButton = true,
  value,
  onChangeText,
  onSubmit,
}: SearchBarProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const [focused, setFocused] = useState(false);
  const canSubmit = Boolean(value.trim()) && !isLoading;

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.field,
          { backgroundColor: palette.card, borderColor: focused ? palette.highlight : palette.border },
          Shadows.subtle,
        ]}>
        <Ionicons color={palette.tertiary} name="search" size={17} />
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={WORD_INPUT_MAX_LENGTH}
          onBlur={() => setFocused(false)}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onSubmitEditing={onSubmit}
          placeholder="Type a word"
          placeholderTextColor={palette.tertiary}
          returnKeyType="search"
          style={[styles.input, { color: palette.primary }]}
          value={value}
        />
        {isLoading ? (
          <ActivityIndicator color={palette.accent} size="small" />
        ) : value.length > 0 ? (
          <TouchableOpacity activeOpacity={0.6} hitSlop={8} onPress={() => onChangeText('')}>
            <Ionicons color={palette.tertiary} name="close" size={17} />
          </TouchableOpacity>
        ) : null}
      </View>

      {showSearchButton ? (
        <TouchableOpacity
          activeOpacity={0.75}
          disabled={!canSubmit}
          onPress={onSubmit}
          style={[
            styles.button,
            { backgroundColor: palette.primary, opacity: canSubmit ? 1 : 0.4 },
          ]}>
          {isLoading ? (
            <ActivityIndicator color={palette.bg} size="small" />
          ) : (
            <Text style={[styles.buttonText, { color: palette.bg }]}>SEARCH</Text>
          )}
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderRadius: Radius.lg,
    height: 48,
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  buttonText: {
    fontFamily: Typography.family.sans,
    fontSize: Typography.size.button,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  field: {
    alignItems: 'center',
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.base,
  },
  input: {
    flex: 1,
    fontFamily: Typography.family.sans,
    fontSize: 17,
    letterSpacing: -0.2,
    paddingVertical: Spacing.md,
  },
  wrap: { marginBottom: Spacing.xs },
});
