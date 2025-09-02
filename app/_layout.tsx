import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    Itim: require('../assets/fonts/Itim-Regular.ttf'),
  });


  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  // To use the Itim font globally, create a custom AppText component and use it throughout your app.
  // The global patch using Text.defaultProps is not supported in the latest React Native/Expo.

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack initialRouteName='signup'>
        <Stack.Screen name="(tabs)" options={{ headerShown: false}} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
         <Stack.Screen name="signup" options={{ headerShown: false }} />
          <Stack.Screen name="forgotpassword" options={{ headerShown: false }} />
           <Stack.Screen name="forgotpassword2" options={{ headerShown: false }} />
          <Stack.Screen name="homescreen" options={{ headerShown: false }} />
           <Stack.Screen name="quiz" options={{ headerShown: false }} />
            <Stack.Screen name="result" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
