import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
    reminderHour: number,
    reminderMinute: number,
    lastShownStreak: number,
    longestStreak: number,
    hasOnboarded: boolean,
    setLastShownStreak: (n: number) => void,
    updateLongestStreak: (streak: number) => void,
    setReminderTime: (hour: number, minute: number) => void,
    completeOnboarding: () => void,
}

export const useSettingsStore = create<SettingsState>()(
    persist(
        (set) => ({
            reminderHour: 9,
            reminderMinute: 0,
            lastShownStreak: 0,
            longestStreak: 0,
            hasOnboarded: false,
            setReminderTime: (hour, minute) => 
                set({ reminderHour: hour, reminderMinute: minute }),
            setLastShownStreak: (n) => set ({ lastShownStreak: n }),
            updateLongestStreak: (streak) => 
                set((state) => ({
                    longestStreak: Math.max(state.longestStreak, streak),
                })),
            completeOnboarding: () => 
                set({ hasOnboarded: true }),
        }),
        {
            name: 'unfold-settings',
            storage: createJSONStorage(() => AsyncStorage),
        }
    )
);