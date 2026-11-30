"use client";

import { useSyncExternalStore } from "react";
import { COLORS } from "@/data/colors";
import { SETTINGS } from "@/lib/settings";
import type { CartItem, ColorKey } from "@/lib/types";

/*
 * Savatcha brauzerning localStorage'ida saqlanadi (xaridor ro'yxatdan o'tmaydi).
 * useSyncExternalStore server render paytida bo'sh savatcha ko'rsatadi,
 * brauzerda esa saqlangan savatchani o'qiydi.
 */

const KEY = "mubi-cart-v3";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

export const lineKey = (i: Pick<CartItem, "productId" | "color" | "size">) => `${i.productId}|${i.color}|${i.size}`;

function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return EMPTY;
  return raw
    .filter((i): i is CartItem =>
      !!i && typeof i === "object" &&
      Number.isInteger(i.productId) && typeof i.color === "string" && i.color in COLORS &&
      typeof i.size === "string" && Number.isInteger(i.qty) && i.qty > 0)
    .map((i) => ({ productId: i.productId, color: i.color as ColorKey, size: i.size, qty: Math.min(i.qty, SETTINGS.maxQtyPerLine) }));
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    items = raw ? sanitize(JSON.parse(raw)) : EMPTY;
  } catch {
    items = EMPTY;
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function commit(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* saqlab bo'lmasa ham savatcha shu sahifada ishlaydi */
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return items;
}

const getServerSnapshot = () => EMPTY;

export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const cart = {
  add(item: CartItem, maxQty: number = SETTINGS.maxQtyPerLine) {
    load();
    const key = lineKey(item);
    const limit = Math.min(maxQty, SETTINGS.maxQtyPerLine);
    const existing = items.find((i) => lineKey(i) === key);
    commit(existing
      ? items.map((i) => (lineKey(i) === key ? { ...i, qty: Math.min(limit, i.qty + item.qty) } : i))
      : [...items, { ...item, qty: Math.min(limit, item.qty) }]);
  },
  setQty(key: string, qty: number) {
    load();
    commit(items.map((i) => (lineKey(i) === key ? { ...i, qty: Math.max(1, Math.min(SETTINGS.maxQtyPerLine, qty)) } : i)));
  },
  remove(key: string) {
    load();
    commit(items.filter((i) => lineKey(i) !== key));
  },
  clear() {
    commit(EMPTY);
  },
};
