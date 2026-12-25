import { useEffect, useState } from "react";
import { useSettingsStore } from "@/store/useSettingsStore";

export function useSettingsHydrated() {
    const [hydrated, setHydrated] = useState(useSettingsStore.persist.hasHydrated());
    useEffect(() => {
        if (useSettingsStore.persist.hasHydrated()) setHydrated(true);
        return useSettingsStore.persist.onFinishHydration(() => setHydrated(true));
    }, []);
    return hydrated;
}