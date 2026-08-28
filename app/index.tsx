import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { useUserProfileStore } from '@/stores/userProfileStore';
import { useAuthStore } from '@/stores/authStore';
import { View, ActivityIndicator } from 'react-native';
import { colors } from '@/constants/theme';

export default function IndexScreen() {
  const hasSeenOnboarding = useUserProfileStore((state) => state.hasSeenOnboarding);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAuthHydrated = useAuthStore((state) => state.isHydrated);
  const [isProfileHydrated, setIsProfileHydrated] = useState(false);

  useEffect(() => {
    // Start auth store hydration
    useAuthStore.getState().hydrate();

    // Wait for Zustand to rehydrate user profile store from AsyncStorage
    useUserProfileStore.persist.onFinishHydration(() => {
      setIsProfileHydrated(true);
    });
    
    // Fallback if already hydrated before listener attached
    if (useUserProfileStore.persist.hasHydrated()) {
      setIsProfileHydrated(true);
    }
  }, []);

  const isFullyHydrated = isProfileHydrated && isAuthHydrated;

  if (!isFullyHydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-background dark:bg-dark-background">
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!hasSeenOnboarding) {
    return <Redirect href="/onboarding" />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <Redirect href="/(tabs)" />;
}
