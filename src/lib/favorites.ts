/**
 * Saved favorites — the competitor study's structural follow-up
 * (CruiseDirect's "heart a sailing to compare later" is the category's
 * return-visit driver). Pure logic + a storage adapter; the UI wiring is
 * a plain structural toggle on the deal card, ahead of the design phase.
 *
 * Favorites are the visitor's own list on their own device — nothing is
 * sent anywhere, and no account is needed.
 */

export const FAVORITES_STORAGE_KEY = "sam-mac-cruises:favorites";

/** Add the id if absent, remove it if present. Never duplicates. */
export function toggleFavorite(ids: readonly string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}

export function isFavorite(ids: readonly string[], id: string): boolean {
  return ids.includes(id);
}

/** The slice of Web Storage this module needs — injectable for tests. */
export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Load saved sailing ids. Any problem — no storage, blocked storage,
 * corrupt or unexpected content — resolves to an empty list rather than
 * an error: favorites are a convenience, never a failure mode.
 */
export function loadFavorites(storage: KeyValueStorage | null): string[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((x): x is string => typeof x === "string"))];
  } catch {
    return [];
  }
}

/** Persist saved sailing ids. A storage failure is swallowed — the list still works for the visit. */
export function saveFavorites(storage: KeyValueStorage | null, ids: readonly string[]): void {
  if (!storage) return;
  try {
    storage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Storage full or blocked: favorites simply don't persist.
  }
}

/** The browser's localStorage, or null where it is unavailable/blocked. */
export function browserStorage(): KeyValueStorage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
