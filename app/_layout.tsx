import { useEffect } from 'react';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts, Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold } from '@expo-google-fonts/manrope';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useUserProfileStore } from '../stores/userProfileStore';
import { colorScheme } from 'nativewind';
import { StyleSheet } from 'react-native';
import '../global.css';

// Force class-based dark mode in react-native-css-interop / NativeWind v4
if (typeof (StyleSheet as any).setFlag === 'function') {
  (StyleSheet as any).setFlag('darkMode', 'class');
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope: Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
  });

  const themePreference = useUserProfileStore((s) => s.themePreference);

  useEffect(() => {
    colorScheme.set(themePreference);
  }, [themePreference]);

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Slot />
    </QueryClientProvider>
  );
}
