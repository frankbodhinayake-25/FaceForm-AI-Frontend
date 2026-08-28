import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfileState {
  hasSeenOnboarding: boolean;
  themePreference: 'system' | 'light' | 'dark';
  setHasSeenOnboarding: (value: boolean) => void;
  setThemePreference: (theme: 'system' | 'light' | 'dark') => void;
}

export const useUserProfileStore = create<UserProfileState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      themePreference: 'system',
      setHasSeenOnboarding: (value) => set({ hasSeenOnboarding: value }),
      setThemePreference: (theme) => set({ themePreference: theme }),
    }),
    {
      name: 'user-profile-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
