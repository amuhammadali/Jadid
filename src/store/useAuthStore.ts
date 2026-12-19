import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateStats: (partial: Partial<User['stats']>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
      updateStats: (partial) =>
        set((state) => {
          if (!state.user) return state;
          return {
            user: {
              ...state.user,
              stats: {
                ...state.user.stats,
                ...partial,
              },
            },
          };
        }),
    }),
    {
      name: 'jadid-ai-auth',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
