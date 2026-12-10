import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { Color, Motion, Type } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: Motion.duration, fade: Platform.OS === 'ios' });

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts([
    {
      fontFamily: Type.family,
      fontDefinitions: [
        {
          path: require('@/assets/fonts/iosevka-regular.ttf'),
          weight: 400,
          style: 'normal',
        },
        {
          path: require('@/assets/fonts/iosevka-bold.ttf'),
          weight: 700,
          style: 'normal',
        },
      ],
    },
  ]);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Color.canvas },
        }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
