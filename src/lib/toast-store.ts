"use client";

import { useSyncExternalStore } from "react";

type ToastState = { id: number; message: string } | null;

let state: ToastState = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function showToast(message: string) {
  state = { id: (state?.id ?? 0) + 1, message };
  emit();
  clearTimeout(timer);
  timer = setTimeout(() => {
    state = null;
    emit();
  }, 3200);
}

export function hideToast() {
  clearTimeout(timer);
  state = null;
  emit();
}

export function useToast(): ToastState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => null,
  );
}
