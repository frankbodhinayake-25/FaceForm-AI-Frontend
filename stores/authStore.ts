import { create } from 'zustand';
import { secureStorage } from '@/services/storage/secureStorage';

export interface User {
  id: string;
  name: string;
  email: string;
  created_at?: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isHydrated: boolean;
  isAuthenticated: boolean;
  hydrate: () => Promise<void>;
  setSession: (
    tokens: { access_token: string; refresh_token: string },
    user: User
  ) => Promise<void>;
  clearSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  refreshToken: null,
  isHydrated: false,
  isAuthenticated: false,

  hydrate: async () => {
    try {
      const accessToken = await secureStorage.getItem('access_token');
      const refreshToken = await secureStorage.getItem('refresh_token');
      const userStr = await secureStorage.getItem('user');

      let user: User | null = null;
      if (userStr) {
        try {
          user = JSON.parse(userStr);
        } catch (e) {
          console.error('[authStore] Failed to parse user from secureStorage', e);
        }
      }

      set({
        accessToken,
        refreshToken,
        user,
        isHydrated: true,
        isAuthenticated: !!accessToken && !!refreshToken && !!user,
      });
    } catch (e) {
      console.error('[authStore] Hydration failed', e);
      set({ isHydrated: true });
    }
  },

  setSession: async (tokens, user) => {
    try {
      await secureStorage.setItem('access_token', tokens.access_token);
      await secureStorage.setItem('refresh_token', tokens.refresh_token);
      await secureStorage.setItem('user', JSON.stringify(user));

      set({
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        user,
        isAuthenticated: true,
      });
    } catch (e) {
      console.error('[authStore] setSession failed', e);
      throw e;
    }
  },

  clearSession: async () => {
    try {
      await secureStorage.deleteItem('access_token');
      await secureStorage.deleteItem('refresh_token');
      await secureStorage.deleteItem('user');

      set({
        accessToken: null,
        refreshToken: null,
        user: null,
        isAuthenticated: false,
      });
    } catch (e) {
      console.error('[authStore] clearSession failed', e);
      throw e;
    }
  },
}));
