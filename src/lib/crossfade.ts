import { flushSync } from "react-dom";
import { reducedMotion } from "./tween";

// Changes the page and, where supported, crossfades from the old look to
// the new one. For the theme and language switches.
export function crossfade(update: () => void) {
  if (typeof document.startViewTransition !== "function" || reducedMotion())
    update();
  else document.startViewTransition(() => flushSync(update));
}
