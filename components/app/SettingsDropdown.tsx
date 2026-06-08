import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Radius, Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

export interface SettingsDropdownOption {
  label: string;
  value: string;
}

interface SettingsDropdownProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onSelect: (value: string) => void;
  options: SettingsDropdownOption[];
  value: string;
}

export default function SettingsDropdown({ icon, label, onSelect, options, value }: SettingsDropdownProps) {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const [open, setOpen] = useState(false);
  const selected = options.find((item) => item.value === value)?.label ?? value;

  return (
    <View style={[styles.wrap, { borderBottomColor: palette.border }]}>
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => setOpen((current) => !current)}
        style={styles.header}>
        <Ionicons color={palette.secondary} name={icon} size={18} />
        <Text style={[styles.label, { color: palette.primary }]}>{label}</Text>
        <Text style={[styles.value, { color: palette.secondary }]}>{selected}</Text>
        <Ionicons color={palette.tertiary} name={open ? 'chevron-up' : 'chevron-down'} size={16} />
      </TouchableOpacity>

      {open ? (
        <View style={[styles.menu, { backgroundColor: palette.cardSecondary, borderColor: palette.border }]}>
          {options.map((option) => {
            const active = option.value === value;
            return (
              <TouchableOpacity
                key={option.value}
                activeOpacity={0.6}
                onPress={() => {
                  onSelect(option.value);
                  setOpen(false);
                }}
                style={[styles.option, active && { backgroundColor: palette.accentLight }]}>
                <Text style={[styles.optionText, { color: active ? palette.primary : palette.secondary }]}>
                  {option.label}
                </Text>
                {active ? <Ionicons color={palette.accent} name="checkmark" size={16} /> : null}
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
    minHeight: 52,
    paddingVertical: Spacing.md,
  },
  label: { flex: 1, fontFamily: Typography.family.sans, fontSize: Typography.size.body },
  menu: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  option: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  optionText: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall },
  value: { fontFamily: Typography.family.sans, fontSize: Typography.size.bodySmall },
  wrap: { borderBottomWidth: StyleSheet.hairlineWidth },
});
