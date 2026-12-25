import AppTabs from '@/components/app-tabs';
import { Redirect } from 'expo-router';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useSettingsHydrated } from '@/hooks/useSettingsHydrated';

export default function TabsLayout() {
    const hydrated = useSettingsHydrated();
    const hasOnboarded = useSettingsStore((s) => s.hasOnboarded);

    if (!hydrated) return null;
    if (!hasOnboarded) return <Redirect href="/onboarding" />;
    return <AppTabs />;
}