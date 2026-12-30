import { useSyncExternalStore } from "react";
import { EMAIL } from "./contact";

// Kept outside React's tree, so copying only re-renders the toast and the
// copy button, not the whole page.
let copied = false;
let timer: number | undefined;
const listeners = new Set<() => void>();
const set = (value: boolean) => {
  copied = value;
  listeners.forEach((listener) => listener());
};

// Copies the address for pasting elsewhere, in addition to letting a
// mailto: link open the visitor's mail app as normal.
export function copyEmail() {
  navigator.clipboard?.writeText(EMAIL).then(
    () => {
      clearTimeout(timer);
      set(true);
      timer = window.setTimeout(() => set(false), 2500);
    },
    // Blocked by the browser: the mailto: link still works.
    () => undefined,
  );
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const useEmailCopied = () =>
  useSyncExternalStore(
    subscribe,
    () => copied,
    () => false,
  );
