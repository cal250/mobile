import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Colors, Spacing, Typography } from '@/constants/theme';

interface AnimatedSplashScreenProps {
  onFinish: () => void;
}

export default function AnimatedSplashScreen({ onFinish }: AnimatedSplashScreenProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion) return onFinish();
      Animated.sequence([
        Animated.parallel([
          Animated.timing(opacity, { duration: 450, toValue: 1, useNativeDriver: true }),
          Animated.spring(scale, { speed: 8, toValue: 1, useNativeDriver: true }),
        ]),
        Animated.delay(1600),
        Animated.timing(opacity, { duration: 250, toValue: 0, useNativeDriver: true }),
      ]).start(onFinish);
    });
  }, [onFinish, opacity, scale]);

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.screen}>
      <StatusBar hidden />
      <Animated.View style={[styles.content, { opacity, transform: [{ scale }] }]}>
        <View style={styles.badge}><Text style={styles.badgeText}>Aa</Text></View>
        <Text style={styles.title}>LexiTech</Text>
        <Text style={styles.subtitle}>Dictionary</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: 'center', backgroundColor: Colors.bg.dark, flex: 1, justifyContent: 'center' },
  content: { alignItems: 'center', gap: Spacing.sm },
  badge: { borderColor: Colors.accent.primary, borderRadius: 18, borderWidth: 1, padding: Spacing.base },
  badgeText: { color: Colors.accent.light, fontFamily: Typography.family.display, fontSize: 32 },
  title: { color: Colors.ink.inverted, fontFamily: Typography.family.display, fontSize: 32 },
  subtitle: { color: Colors.accent.light, fontFamily: Typography.family.displayItalic, fontSize: 14 },
});
