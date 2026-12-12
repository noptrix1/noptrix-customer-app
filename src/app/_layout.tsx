import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { useSignatureTheme, SignatureThemeProvider } from '@/providers/theme-provider';
import { AuthProvider } from '@/providers/auth-provider';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { colors, resolvedTheme } = useSignatureTheme();
  const isDark = resolvedTheme === 'dark';
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch((error: unknown) => {
      console.error('Unable to update the native root background color.', error);
    });
  }, [colors.background]);

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.backgroundElement,
      text: colors.text,
      border: colors.border,
      notification: colors.error,
    },
  };

  return (
    <>
      <StatusBar
        style={isDark ? 'light' : 'dark'}
      />
      <ThemeProvider value={navigationTheme}>
        <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="search" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="product/[productId]" />
          <Stack.Screen name="category/[categoryId]" />
          <Stack.Screen name="checkout" />
          <Stack.Screen name="orders/[orderId]" />
      </Stack>
      </ThemeProvider>
    </>
  );
}

export default function RootLayout() {
  return (
    <SignatureThemeProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </SignatureThemeProvider>
  );
}
