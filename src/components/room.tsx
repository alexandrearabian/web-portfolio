import type { BoardSection } from "./knight-board";

// A section is a room: only one is on the page at a time, below the
// board's runway. It overlaps the runway's last screen, hidden, and shows
// the moment the growing square has filled the screen (`revealed`),
// rising in on top of it. Leaving mirrors the square: the board clips the
// section to the shrinking square (knight-board.tsx), so the page folds
// back into its square on the board. At least a screen tall so the runway
// can always be scrolled to its end.
//
// Every room is in the HTML, for search engines and for visitors without
// JavaScript; the ones not in use are display: none, so opening one builds
// nothing and their images don't load. The show and hide timing is CSS
// (globals.css, "room").
export function Room({
  id,
  active,
  revealed,
  children,
}: {
  id: BoardSection["id"];
  active: boolean;
  revealed: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-active={active || undefined}
      data-revealed={(active && revealed) || undefined}
      className="room bg-background relative z-10 -mt-[100svh] min-h-[100svh] flex-col"
    >
      {children}
      {/* A screen of page colour above the section. Invisible in use (it
          matches the full-screen square it sits over), but leaving a
          section shrinks the screen exactly as it was, and that can
          include this space above the section's top. */}
      <div
        aria-hidden
        className="bg-background pointer-events-none absolute inset-x-0 bottom-full h-[100svh]"
      />
      {/* Leaving, the page turns into its square's dark wood as it shrinks
          (knight-board.tsx fades this in). Covers that space too. */}
      <div
        data-fold-tint
        aria-hidden
        className="bg-square-dark pointer-events-none absolute inset-x-0 -top-[100svh] bottom-0 z-20 opacity-0"
      />
    </section>
  );
}
