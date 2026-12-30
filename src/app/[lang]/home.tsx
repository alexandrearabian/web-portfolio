"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { Footer } from "~/components/footer";
import { KnightBoard, type BoardSection } from "~/components/knight-board";
import { CvLink } from "~/components/links";
import { Room } from "~/components/room";
import { About } from "~/components/rooms/about";
import { Contact } from "~/components/rooms/contact";
import { Experience } from "~/components/rooms/experience";
import { Puzzle } from "~/components/rooms/puzzle";
import { Work } from "~/components/rooms/work";
import { CopiedToast } from "~/components/toast";
import { LINK } from "~/components/ui";
import { useLanguage } from "~/contexts/LanguageContext";
import { EMAIL } from "~/lib/contact";
import { copyEmail } from "~/lib/copy-email";
import { cn } from "~/lib/utils";

// Page order, and the piece beside each heading (and on its board square).
const SECTIONS: readonly BoardSection[] = [
  { id: "about", piece: "knight" },
  { id: "experience", piece: "bishop" },
  { id: "projects", piece: "rook" },
  { id: "contact", piece: "queen" },
  { id: "puzzle", piece: "pawn" },
];

// Letters rise out of a clipped line, one after another. A CSS animation
// (animate-rise), so it plays on first paint, before any JavaScript.
function RevealText({
  text,
  delay,
  children,
}: {
  text: string;
  delay: number;
  children?: React.ReactNode;
}) {
  return (
    <span
      className="inline-block overflow-hidden pr-[0.04em] pb-[0.1em]"
      aria-hidden
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="animate-rise inline-block"
          style={{ animationDelay: `${delay + i * 0.03}s` }}
        >
          {char}
        </span>
      ))}
      {children}
    </span>
  );
}

// The first time a section shows, the browser has to shape all its text,
// long enough to hold the knight back on a phone. So once the board has
// settled, and only while nothing else is going on, each hidden room is
// laid out for an instant (never painted) to have that ready.
function useWarmRooms() {
  useEffect(() => {
    if (typeof requestIdleCallback !== "function") return;
    const rooms = [
      ...document.querySelectorAll<HTMLElement>(".room:not([data-active])"),
    ];
    let idle = 0;
    const next = () => {
      const room = rooms.shift();
      if (!room) return;
      room.setAttribute("data-warm", "");
      void room.offsetHeight;
      room.removeAttribute("data-warm");
      idle = requestIdleCallback(next);
    };
    const timer = setTimeout(() => (idle = requestIdleCallback(next)), 1800);
    return () => {
      clearTimeout(timer);
      cancelIdleCallback(idle);
    };
  }, []);
}

export default function HomePage() {
  const { t } = useLanguage();
  const [onBoard, setOnBoard] = useState(true);
  const [active, setActive] = useState(0);
  useWarmRooms();

  // The board is built once per language: crossing into a section (which
  // changes onBoard/active here) mid-scroll mustn't re-render it. The
  // rooms' contents are memoised for the same reason.
  const board = useMemo(
    () => (
      <KnightBoard
        sections={SECTIONS}
        onBoardChange={setOnBoard}
        onActiveChange={setActive}
        intro={
          <>
            <h1
              aria-label="Alexandre Arabian"
              className="font-display text-[clamp(3.5rem,11svh,7rem)] leading-[0.9]"
            >
              <RevealText text="Alex" delay={0.05}>
                <span
                  className="text-brass animate-rise inline-block"
                  style={{ animationDelay: "0.2s" }}
                >
                  .
                </span>
              </RevealText>
            </h1>
            <div className="animate-fade-up" style={{ animationDelay: "0.2s" }}>
              <p className="mt-2 text-lg font-medium sm:text-xl">
                {t.hero.role}
              </p>
              <p className="text-muted-foreground mt-1 sm:text-lg">
                {t.hero.line}
              </p>
            </div>
          </>
        }
        actions={
          <div
            className="animate-fade-up flex items-center justify-center gap-5 text-sm font-medium md:justify-start"
            style={{ animationDelay: "0.35s" }}
          >
            <CvLink className={LINK}>{t.hero.cv}</CvLink>
            <a href={`mailto:${EMAIL}`} onClick={copyEmail} className={LINK}>
              {t.hero.email}
              <ArrowTopRightIcon className="size-4" />
            </a>
          </div>
        }
      />
    ),
    [t],
  );

  const open = SECTIONS[active]!.id;
  const rooms: Record<BoardSection["id"], React.ReactNode> = {
    about: <About />,
    experience: <Experience />,
    projects: <Work />,
    contact: <Contact />,
    puzzle: <Puzzle open={open === "puzzle"} />,
  };

  return (
    <>
      {board}
      {SECTIONS.map(({ id }) => (
        <Room key={id} id={id} active={id === open} revealed={!onBoard}>
          {/* Starts just under the navbar, like any page. */}
          <div
            className={cn(
              "room-content shell flex-1 pt-24 md:pt-32",
              id === "contact" ? "pb-16 md:pb-20" : "pb-28 md:pb-36",
            )}
          >
            {rooms[id]}
          </div>
          {/* Contact is itself the contact sheet; every other room ends
              with the footer. */}
          {id !== "contact" && <Footer />}
        </Room>
      ))}
      <CopiedToast />
    </>
  );
}
