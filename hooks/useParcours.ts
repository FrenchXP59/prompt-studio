import { useEffect, useState, useCallback } from "react";

export function useParcours<T>(
  key: string,
  emptyState: T,
  migrate: (saved: Record<string, unknown>) => T,
  legacyKeys: string[] = [],
  resetStorage = false
) {
  const [app, setApp] = useState<T>(emptyState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (resetStorage) {
      window.localStorage.removeItem(key);
      legacyKeys.forEach((legacyKey) => window.localStorage.removeItem(legacyKey));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHydrated(true);
      return;
    }

    let raw = window.localStorage.getItem(key);
    if (!raw) {
      for (const legacyKey of legacyKeys) {
        raw = window.localStorage.getItem(legacyKey);
        if (raw) break;
      }
    }

    if (raw) {
      try {
        setApp(migrate(JSON.parse(raw)));
      } catch {
        window.localStorage.removeItem(key);
      }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, migrate, resetStorage]);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(key, JSON.stringify(app));
    }
  }, [app, hydrated, key]);

  const update = useCallback(<K extends keyof T>(field: K, value: T[K]) => {
    setApp((current) => ({ ...current, [field]: value }));
  }, []);

  return { app, update, hydrated };
}
