import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { ShareIntentProvider } from "expo-share-intent";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { useSettingsStore } from "@/store/useSettingsStore";
import {
  hasNotificationPermission,
  scheduleDailyReminder,
} from "@/utils/notifications";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export const unstable_settings = { anchor: "(tabs)" };

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const reminderHour = useSettingsStore((s) => s.reminderHour);
  const reminderMinute = useSettingsStore((s) => s.reminderMinute);
  useEffect(() => {
    const setupNotifications = async () => {
      if (await hasNotificationPermission()) {
        await scheduleDailyReminder(reminderHour, reminderMinute);
      }
    };
    void setupNotifications();
  }, [reminderHour, reminderMinute]);

  return (
    <SafeAreaProvider>
      <ShareIntentProvider>
        <ThemeProvider
          value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
        >
          <AnimatedSplashOverlay />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen
              name="shareintent"
              options={{
                presentation: "formSheet",
                sheetGrabberVisible: true,
                sheetAllowedDetents: [0.62],
              }}
            />
            <Stack.Screen name="onboarding" options={{ gestureEnabled: false, animation: 'fade' }} />
          </Stack>
        </ThemeProvider>
      </ShareIntentProvider>
    </SafeAreaProvider>
  );
}
