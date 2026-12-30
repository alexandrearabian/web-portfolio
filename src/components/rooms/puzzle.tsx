"use client";

import dynamic from "next/dynamic";
import { memo } from "react";
import { useLanguage } from "~/contexts/LanguageContext";
import { Heading } from "../ui";

// The puzzle's code is only fetched when its section opens: most visits
// never do, and it shouldn't weigh on the first load. Meanwhile, an empty
// board-sized square.
const ChessPuzzle = dynamic(
  () => import("../chess-puzzle").then((m) => m.ChessPuzzle),
  {
    ssr: false,
    loading: () => (
      <div className="bg-square-light/40 aspect-square w-full max-w-[34rem]" />
    ),
  },
);

export const Puzzle = memo(function Puzzle({ open }: { open: boolean }) {
  const { t } = useLanguage();
  return (
    <>
      <Heading piece="pawn" title={t.nav.puzzle} intro={t.puzzle.intro} />
      {open && <ChessPuzzle />}
    </>
  );
});
