import React, { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { Colors, Spacing, Typography } from '@/constants/theme';

interface AnimatedSplashScreenProps {
  onFinish: () => void;
}

export default function AnimatedSplashScreen({ onFinish }: AnimatedSplashScreenProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const lineWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (reduceMotion) return onFinish();

      Animated.sequence([
        Animated.timing(opacity, { duration: 500, toValue: 1, useNativeDriver: true }),
        Animated.timing(lineWidth, { duration: 600, toValue: 1, useNativeDriver: false }),
        Animated.delay(700),
        Animated.timing(opacity, { duration: 280, toValue: 0, useNativeDriver: true }),
      ]).start(onFinish);
    });
  }, [lineWidth, onFinish, opacity]);

  const ruleScale = lineWidth.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={styles.screen}>
      <StatusBar hidden />
      <Animated.View style={[styles.content, { opacity }]}>
        <Text style={styles.title}>Dictionary</Text>
        <Animated.View style={[styles.rule, { transform: [{ scaleX: ruleScale }] }]} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', gap: Spacing.lg },
  rule: {
    backgroundColor: Colors.highlight,
    height: 1,
    width: 48,
  },
  screen: {
    alignItems: 'center',
    backgroundColor: Colors.bg.dark,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: Colors.ink.inverted,
    fontFamily: Typography.family.display,
    fontSize: 32,
    letterSpacing: -0.4,
  },
});
