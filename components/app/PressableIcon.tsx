import React, { useRef } from 'react';
import { Animated, Pressable, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PressableIconProps {
  color: string;
  name: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export default function PressableIcon({ color, name, onPress, size = 22, style }: PressableIconProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const press = (toValue: number) => Animated.spring(scale, { speed: 40, toValue, useNativeDriver: true }).start();

  return (
    <Pressable onPress={onPress} onPressIn={() => press(0.92)} onPressOut={() => press(1)} style={style}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons color={color} name={name} size={size} />
      </Animated.View>
    </Pressable>
  );
}
