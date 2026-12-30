"use client";

import { cn } from "~/lib/utils";
import { reveal } from "~/lib/reveal";
import { ChessPiece, type PieceType } from "./chess-piece";

// The site's text link: underlined softly, fully on hover.
export const LINK =
  "hover:text-accent inline-flex items-center gap-1.5 underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current";

// A section heading: its piece and title in the display serif, an
// optional intro under it, and a hairline closing the header off from the
// content. The piece is set down on the line, then the hairline is drawn
// (globals.css, "heading").
export function Heading({
  piece,
  title,
  intro,
}: {
  piece: PieceType;
  title: string;
  intro?: string;
}) {
  return (
    <header ref={reveal} data-reveal="heading" className="mb-12 md:mb-16">
      {/* Baseline-aligned: the piece's foot sits 12% above its box's
          bottom, so pulling the box down by that much (-0.1em at 0.86em)
          stands the piece on the title's baseline. */}
      <h2 className="font-display flex items-baseline gap-[0.18em] text-[3.25rem] leading-[0.95] sm:text-7xl lg:text-[5.5rem]">
        <ChessPiece
          type={piece}
          className="heading-piece -mb-[0.1em] size-[0.86em] shrink-0"
        />
        <span className="heading-text">{title}</span>
      </h2>
      {intro && (
        <p className="heading-text text-muted-foreground mt-6 max-w-[54ch] text-lg leading-relaxed">
          {intro}
        </p>
      )}
      <div className="heading-rule bg-border mt-10 h-px origin-left md:mt-12" />
    </header>
  );
}

// The page's one numbering style: italic serif figures in the accent.
export function Numeral({ n, small }: { n: number; small?: boolean }) {
  return (
    <span
      className={cn(
        "font-display text-accent italic tabular-nums",
        small ? "text-2xl" : "text-3xl",
      )}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}

// Tech named in plain text, small and quiet: easier to scan than pills.
export function Tech({ items }: { items: readonly string[] }) {
  return (
    <p className="text-muted-foreground text-sm leading-relaxed">
      {items.join(", ")}
    </p>
  );
}

// One line of an index set in big type: the word large on the left, the
// detail small on the right, hairlines between lines. Hovering a line
// lays the light-wood band across the whole page behind it (light wood in
// either theme, so the text on it is always dark).
export function BigRow({
  word,
  children,
}: {
  word: string;
  children: React.ReactNode;
}) {
  return (
    <li
      ref={reveal}
      data-reveal
      // The list's heading tops the first line; no double hairline.
      className="group border-border relative border-t transition-colors duration-300 first:border-t-0 hover:border-transparent hover:text-[#2b1d12] hover:[--muted-foreground:#5c4430] [&:hover+li]:border-transparent"
    >
      <div
        aria-hidden
        className="bg-square-light absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative grid gap-3 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] sm:items-center sm:gap-10 md:py-6">
        <p className="font-display text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.9] transition-transform duration-300 group-hover:translate-x-2">
          {word}
        </p>
        {/* Heavier on phones: stacked under a smaller big word, the
            regular weight read too faint next to it. */}
        <div className="leading-relaxed font-medium sm:font-normal">
          {children}
        </div>
      </div>
    </li>
  );
}
