"use client";

import { useCallback, useEffect, useState } from "react";
import { api, errorText } from "./api";
import { onNoticesChange } from "./liveNotices";

type State<T> = { data: T | null; error: string | null; loading: boolean; slow: boolean };

/**
 * Loads public data. The last good answer is remembered in the browser and shown
 * straight away, because the free server can take up to a minute to wake up.
 * With `live`, it loads again whenever a notice is posted or deleted.
 */
export function useApi<T>(path: string, live = false) {
  const [state, setState] = useState<State<T>>({ data: null, error: null, loading: true, slow: false });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let mounted = true;
    const key = `cache:${path}`;
    const update = (next: Partial<State<T>>) => mounted && setState((s) => ({ ...s, ...next }));

    const load = async () => {
      await null; // let the first paint match the prerendered page
      let cached: T | null = null;
      try {
        cached = JSON.parse(localStorage.getItem(key) ?? "null");
      } catch {}
      update({ data: cached, error: null, loading: true, slow: false });
      try {
        const data = await api<T>(path);
        update({ data, loading: false, slow: false });
        try {
          localStorage.setItem(key, JSON.stringify(data));
        } catch {}
      } catch (e) {
        update({ error: errorText(e), loading: false, slow: false });
      }
    };

    load();
    const timer = setTimeout(() => mounted && setState((s) => (s.loading ? { ...s, slow: true } : s)), 4000);
    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [path, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);
  useEffect(() => (live ? onNoticesChange(reload) : undefined), [live, reload]);
  return { ...state, reload };
}
