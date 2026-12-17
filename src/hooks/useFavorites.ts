import { useCallback, useEffect, useState } from "react";
import {
  browserStorage,
  isFavorite,
  loadFavorites,
  saveFavorites,
  toggleFavorite,
} from "../lib/favorites";

/** Fired on the window whenever any component changes the saved list, so every card stays in sync. */
const FAVORITES_CHANGED_EVENT = "sam-mac-cruises:favorites-changed";

/**
 * Saved-sailings state, backed by the favorites lib (device-local
 * persistence). Structural wiring only — the design phase owns how this
 * looks; the behavior (toggle, persist, sync across cards) is settled
 * here and unit-covered at the lib level.
 */
export function useFavorites() {
  const [ids, setIds] = useState<string[]>(() => loadFavorites(browserStorage()));

  useEffect(() => {
    const reload = () => setIds(loadFavorites(browserStorage()));
    window.addEventListener(FAVORITES_CHANGED_EVENT, reload);
    window.addEventListener("storage", reload);
    return () => {
      window.removeEventListener(FAVORITES_CHANGED_EVENT, reload);
      window.removeEventListener("storage", reload);
    };
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const next = toggleFavorite(ids, id);
      saveFavorites(browserStorage(), next);
      setIds(next);
      window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));
    },
    [ids],
  );

  const has = useCallback((id: string) => isFavorite(ids, id), [ids]);

  return { ids, toggle, has };
}
