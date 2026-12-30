// Entrances on scroll. Give an element `data-reveal` and this ref, and it
// animates in (globals.css) the first time it's seen. One observer serves
// the whole page, and the animation itself is CSS.
let observer: IntersectionObserver | undefined;

export function reveal(el: Element | null) {
  if (!el || el.hasAttribute("data-in")) return;
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-in", "");
        observer!.unobserve(target);
      }
    },
    { threshold: 0.12 },
  );
  observer.observe(el);
  return () => observer!.unobserve(el);
}

// The order of an element within its group: each waits a little longer.
export const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
