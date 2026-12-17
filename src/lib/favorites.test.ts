import { describe, expect, it } from "vitest";
import {
  FAVORITES_STORAGE_KEY,
  isFavorite,
  loadFavorites,
  saveFavorites,
  toggleFavorite,
  type KeyValueStorage,
} from "./favorites";

function fakeStorage(initial: Record<string, string> = {}): KeyValueStorage & { data: Map<string, string> } {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => {
      data.set(k, v);
    },
  };
}

describe("toggleFavorite", () => {
  it("adds an id that is not saved and removes one that is", () => {
    expect(toggleFavorite([], "a")).toEqual(["a"]);
    expect(toggleFavorite(["a", "b"], "a")).toEqual(["b"]);
    expect(toggleFavorite(["a"], "b")).toEqual(["a", "b"]);
  });

  it("never duplicates an id", () => {
    const once = toggleFavorite([], "a");
    expect(toggleFavorite(once, "a")).toEqual([]);
    expect(new Set(toggleFavorite(once, "b")).size).toBe(2);
  });
});

describe("isFavorite", () => {
  it("reflects membership", () => {
    expect(isFavorite(["a"], "a")).toBe(true);
    expect(isFavorite(["a"], "b")).toBe(false);
    expect(isFavorite([], "a")).toBe(false);
  });
});

describe("loadFavorites / saveFavorites", () => {
  it("round-trips through storage", () => {
    const storage = fakeStorage();
    saveFavorites(storage, ["a", "b"]);
    expect(storage.data.get(FAVORITES_STORAGE_KEY)).toBe('["a","b"]');
    expect(loadFavorites(storage)).toEqual(["a", "b"]);
  });

  it("returns an empty list when nothing is stored", () => {
    expect(loadFavorites(fakeStorage())).toEqual([]);
  });

  it("survives corrupt or unexpected stored content", () => {
    expect(loadFavorites(fakeStorage({ [FAVORITES_STORAGE_KEY]: "not json" }))).toEqual([]);
    expect(loadFavorites(fakeStorage({ [FAVORITES_STORAGE_KEY]: '{"a":1}' }))).toEqual([]);
    expect(loadFavorites(fakeStorage({ [FAVORITES_STORAGE_KEY]: '["a", 7, "a", null]' }))).toEqual(["a"]);
  });

  it("treats missing storage as an empty list and a no-op save", () => {
    expect(loadFavorites(null)).toEqual([]);
    expect(() => saveFavorites(null, ["a"])).not.toThrow();
  });

  it("swallows storage write failures", () => {
    const throwing: KeyValueStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(() => saveFavorites(throwing, ["a"])).not.toThrow();
  });
});
