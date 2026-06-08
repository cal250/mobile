import React, { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';

import PressableIcon from '@/components/app/PressableIcon';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { Spacing, Typography } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeModeContext';

interface AppTopBarProps {
  leftIcon?: keyof typeof Ionicons.glyphMap;
  onMenuPress?: () => void;
  showMenu?: boolean;
  title?: string;
}

export default function AppTopBar({
  leftIcon = 'menu',
  onMenuPress,
  showMenu = true,
  title = 'Dictionary',
}: AppTopBarProps) {
  const { themeMode, toggleTheme } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);
  const navigation = useNavigation();

  const openDrawer = useCallback(() => {
    navigation.dispatch(DrawerActions.openDrawer());
  }, [navigation]);

  return (
    <View style={[styles.wrap, { borderBottomColor: palette.border }]}>
      <View style={styles.bar}>
        {showMenu ? (
          <PressableIcon color={palette.secondary} name={leftIcon} onPress={onMenuPress ?? openDrawer} size={21} />
        ) : (
          <View style={styles.spacer} />
        )}
        <View style={styles.brand}>
          <Text style={[styles.title, { color: palette.primary }]}>{title}</Text>
          <View style={[styles.rule, { backgroundColor: palette.highlight }]} />
        </View>
        <PressableIcon
          color={palette.secondary}
          name={themeMode === 'dark' ? 'moon-outline' : 'sunny-outline'}
          onPress={toggleTheme}
          size={20}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingBottom: Spacing.md,
  },
  brand: { alignItems: 'center', flex: 1, gap: 6 },
  rule: { height: 1, width: 24 },
  spacer: { width: 21 },
  title: {
    fontFamily: Typography.family.display,
    fontSize: 22,
    letterSpacing: 0.2,
  },
  wrap: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: Spacing.lg,
  },
});
