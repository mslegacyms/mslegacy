"use client";

import { useCallback, useSyncExternalStore } from "react";
import { MAX_COMPARE } from "./deskCard";

const STORAGE_KEY = "mslegacy.desk.compare";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let memory: string[] = EMPTY;
let loaded = false;

function load(): string[] {
  if (loaded) return memory;
  loaded = true;
  try {
    const parsed = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) ?? "[]");
    memory = Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string").slice(0, MAX_COMPARE) : EMPTY;
  } catch { memory = EMPTY; }
  return memory;
}

function save(next: string[]) {
  memory = next;
  try { window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage unavailable: the selection lasts until the tab closes or reloads */ }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

/** Comparison selection shared by project cards and project pages, kept for the browser session. */
export function useCompareSelection(): { ids: string[]; toggle: (id: string) => "added" | "removed" | "full"; clear: () => void } {
  const ids = useSyncExternalStore(subscribe, load, () => EMPTY);
  const toggle = useCallback((id: string) => {
    const current = load();
    if (current.includes(id)) { save(current.filter((existing) => existing !== id)); return "removed" as const; }
    if (current.length >= MAX_COMPARE) return "full" as const;
    save([...current, id]);
    return "added" as const;
  }, []);
  const clear = useCallback(() => save(EMPTY), []);
  return { ids, toggle, clear };
}
