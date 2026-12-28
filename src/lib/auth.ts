import { useSyncExternalStore } from "react";

// Demo-only, client-side sign-in. There is no server: anyone can read these values.
export const DEMO_USERNAME = "admin";
export const DEMO_PASSWORD = "Academy@$4939";
const SESSION_KEY = "pa-demo-admin-session";

export function checkCredentials(username: string, password: string): boolean {
  return username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD;
}

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

function read(): boolean {
  try {
    return window.localStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function signIn(username: string, password: string): boolean {
  if (!checkCredentials(username, password)) return false;
  try {
    window.localStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage unavailable: session lasts until reload */
  }
  emit();
  return true;
}

export function signOut() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
  emit();
}

export function useAdminSession(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

const noop = () => () => {};
/** False on the server and during hydration, true afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
