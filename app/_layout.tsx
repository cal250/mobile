import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import AnimatedSplashScreen from '@/components/feedback/AnimatedSplashScreen';
import HistoryDrawerContent from '@/components/navigation/HistoryDrawerContent';
import { getDictionaryPalette } from '@/constants/dictionaryPalette';
import { AppProvider } from '@/context/AppContext';
import { AppSettingsProvider } from '@/context/AppSettingsContext';
import { ConfirmProvider } from '@/context/ConfirmContext';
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
          <AppSettingsProvider>
            <ToastProvider>
              <ConfirmProvider>
                <RootDrawer />
              </ConfirmProvider>
            </ToastProvider>
          </AppSettingsProvider>
        </AppProvider>
      </ThemeModeProvider>
    </GestureHandlerRootView>
  );
}

function RootDrawer() {
  const { themeMode } = useThemeMode();
  const palette = getDictionaryPalette(themeMode);

  return (
    <ThemeProvider value={themeMode === 'dark' ? DarkTheme : DefaultTheme}>
      <Drawer
        drawerContent={(props) => <HistoryDrawerContent {...props} />}
        screenOptions={{
          drawerActiveTintColor: palette.primary,
          drawerInactiveTintColor: palette.secondary,
          drawerStyle: { backgroundColor: palette.card, width: 300 },
          headerShown: false,
          overlayColor: palette.overlay,
          swipeEdgeWidth: 56,
        }}>
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerItemStyle: { display: 'none' },
            drawerLabel: 'Dictionary',
            title: 'Dictionary',
          }}
        />
      </Drawer>
      <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}
