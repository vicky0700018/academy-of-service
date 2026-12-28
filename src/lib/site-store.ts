import { useSyncExternalStore } from "react";
import { defaultData, type SiteData } from "./site-data";

const KEY = "pa-demo-site-data-v1";
let state: SiteData = defaultData;
let loaded = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function mergeWithDefaults(stored: unknown): SiteData {
  if (!stored || typeof stored !== "object") return defaultData;
  const s = stored as Record<string, unknown>;
  const out: Record<string, unknown> = { ...defaultData };
  for (const [key, def] of Object.entries(defaultData)) {
    const val = s[key];
    if (Array.isArray(def)) {
      if (Array.isArray(val)) out[key] = val;
    } else if (val && typeof val === "object" && !Array.isArray(val)) {
      out[key] = { ...(def as object), ...(val as object) };
    }
  }
  return out as unknown as SiteData;
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = mergeWithDefaults(JSON.parse(raw));
  } catch {
    state = defaultData;
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    state = defaultData;
    load();
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): SiteData {
  load();
  return state;
}

/** Site content: demo defaults on the server, the browser's saved copy after hydration. */
export function useSite(): SiteData {
  return useSyncExternalStore(subscribe, getSnapshot, () => defaultData);
}

/** Saves a change. Returns false when the browser's storage is full or unavailable. */
export function updateSite(fn: (d: SiteData) => SiteData): boolean {
  load();
  const next = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  state = next;
  emit();
  return true;
}

export function resetSite() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  state = defaultData;
  loaded = true;
  emit();
}

export function newId(): string {
  return `${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function dateParts(iso: string): { day: string; month: string; year: string } {
  const [y = "", m = "", d = ""] = iso.slice(0, 10).split("-");
  return { day: d || "--", month: MONTHS[Number(m) - 1] ?? "", year: y };
}
export function formatDate(iso: string): string {
  const p = dateParts(iso);
  return p.month ? `${Number(p.day)} ${p.month} ${p.year}` : iso;
}
export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}
