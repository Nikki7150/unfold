import { useState, useCallback } from 'react';
import { AppState, Linking } from 'react-native';
import { useFocusEffect } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { requestNotificationPermission } from '@/utils/notifications';

export type PermissionState = 'granted' | 'denied' | 'undetermined';

async function readStatus(): Promise<PermissionState> {
    try {
        const { status } = await Notifications.getPermissionsAsync();
        return status as PermissionState;
    } catch {
        return 'undetermined';
    }
}

export function useNotificationPermission() {
    const [status, setStatus] = useState<PermissionState>('undetermined');
    const [loading, setLoading] = useState(true);

    const refreshPermission = useCallback(async () => {
        setStatus(await readStatus());
        setLoading(false);
    }, []);

    // re-check when the tab is focused, and when the app returns from iOS Settings
    useFocusEffect(
        useCallback(() => {
            let active = true;
            const check = async () => {
                const next = await readStatus();
                if (active) {
                    setStatus(next);
                    setLoading(false);
                }
            };
            check();
            const sub = AppState.addEventListener('change', (state) => {
                if (state === 'active') check();
            });
            return () => {
                active = false;
                sub.remove();
            };
        }, [])
    );

    const requestNotificationsPermission = useCallback(async () => {
        setLoading(true);
        await requestNotificationPermission();
        const next = await readStatus();
        setStatus(next);
        setLoading(false);
        return next;
    }, []);

    const openNotificationsSettings = useCallback(() => Linking.openSettings(), []);

    return {
        status,
        loading,
        isGranted: status === 'granted',
        refreshPermission,
        requestNotificationsPermission,
        openNotificationsSettings,
    };
}