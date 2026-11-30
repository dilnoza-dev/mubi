"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** Server va birinchi render paytida false, brauzerda gidratatsiyadan keyin true. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}
