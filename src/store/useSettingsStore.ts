import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { AppLanguage, ThemeMode } from '../types';

interface SettingsState {
  language: AppLanguage;
  theme: ThemeMode;
  notificationsEnabled: boolean;
  dailyReminderTime: '08:00' | '12:00' | '18:00';
  hasSeenOnboarding: boolean;
  setLanguage: (language: AppLanguage) => void;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setDailyReminderTime: (time: '08:00' | '12:00' | '18:00') => void;
  setHasSeenOnboarding: (seen: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      language: 'uz_lat',
      theme: 'light',
      notificationsEnabled: true,
      dailyReminderTime: '08:00',
      hasSeenOnboarding: false,
      setLanguage: (language) => set({ language }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setTheme: (theme) => set({ theme }),
      setNotificationsEnabled: (notificationsEnabled) =>
        set({ notificationsEnabled }),
      setDailyReminderTime: (dailyReminderTime) => set({ dailyReminderTime }),
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
    }),
    {
      name: 'jadid-ai-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
