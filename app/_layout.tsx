import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import AnimatedSplashScreen from '@/components/feedback/AnimatedSplashScreen';
import { AppProvider } from '@/context/AppContext';
import { ThemeModeProvider, useThemeMode } from '@/context/ThemeModeContext';
import { ToastProvider } from '@/context/ToastContext';
import { useAppBootstrap } from '@/hooks/useAppBootstrap';

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const { finishSplash, fontsLoaded, showSplash } = useAppBootstrap();

  if (!fontsLoaded) return null;
  if (showSplash) return <AnimatedSplashScreen onFinish={finishSplash} />;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeModeProvider>
        <AppProvider>
          <ToastProvider>
            <RootStack />
          </ToastProvider>
        </AppProvider>
      </ThemeModeProvider>
    </GestureHandlerRootView>
  );
}

function RootStack() {
  const { themeMode } = useThemeMode();

  return (
    <ThemeProvider value={themeMode === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
