"use client";

import { useSyncExternalStore } from "react";

/** The visitor's answer about Google Analytics. `null` means they have not answered yet. */
export type Choice = "granted" | "denied" | null;

export const gaId = process.env.NEXT_PUBLIC_GA_ID;

const key = "google-analytics";
const listeners = new Set<() => void>();
// Used when the browser blocks local storage: the answer then lasts until the page is closed.
let memory: Choice = null;
let reopened = false;

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readChoice(): Choice {
  try {
    const value = localStorage.getItem(key);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return memory;
  }
}

export function saveChoice(choice: "granted" | "denied") {
  memory = choice;
  reopened = false;
  try {
    localStorage.setItem(key, choice);
  } catch {
    // Kept in memory only.
  }
  emit();
}

/** Shows the notice again; the previous answer stays in force until a new one is given. */
export function reopenNotice() {
  reopened = true;
  emit();
}

/** `undefined` on the server and while hydrating, so nothing from Google is loaded too early. */
export function useChoice() {
  return useSyncExternalStore<Choice | undefined>(subscribe, readChoice, () => undefined);
}

export function useReopened() {
  return useSyncExternalStore(
    subscribe,
    () => reopened,
    () => false,
  );
}
