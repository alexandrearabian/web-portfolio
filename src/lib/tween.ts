export const reducedMotion = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

// Runs a value from `from` to `to` at a steady pace, one update a frame.
// The clock starts on the first frame, so work done just before it (a
// section rendering) delays the move instead of skipping its beginning.
export function tween(
  from: number,
  to: number,
  seconds: number,
  onUpdate: (value: number) => void,
) {
  return new Promise<void>((resolve) => {
    if (seconds <= 0 || from === to) {
      onUpdate(to);
      // Two frames: whatever was just rendered has a layout to land on.
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      return;
    }
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const k = Math.min(1, (now - start) / (seconds * 1000));
      onUpdate(from + (to - from) * k);
      if (k < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}
