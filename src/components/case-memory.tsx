"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Which case study the visitor opened last, kept for the browser session. A list page gives only that
 * card a shared view-transition name, so returning from a case study morphs its title back into the
 * right card while every other card simply slides with the page.
 */
const KEY = "last-case";
const listeners = new Set<() => void>();

function read(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null; // storage blocked: no morph back, everything else still works
  }
}

export function rememberCase(slug: string) {
  try {
    sessionStorage.setItem(KEY, slug);
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

/** The last case study opened, or null. Reads null on the server, so hydration always matches. */
export function useLastCase() {
  return useSyncExternalStore(
    (onChange) => {
      listeners.add(onChange);
      return () => listeners.delete(onChange);
    },
    read,
    () => null,
  );
}

/** Rendered by a case-study page so the list knows where the visitor came back from. */
export function RememberCase({ slug }: { slug: string }) {
  useEffect(() => rememberCase(slug), [slug]);
  return null;
}
