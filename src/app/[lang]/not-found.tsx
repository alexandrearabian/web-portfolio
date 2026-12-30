"use client";

import Link from "next/link";
import { useLanguage } from "~/contexts/LanguageContext";
import { ChessPiece } from "~/components/chess-piece";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="shell flex min-h-[100svh] flex-col items-center justify-center pt-24 pb-16 text-center">
      {/* The king tips over, and freezes halfway: no legal move left. */}
      <div aria-hidden className="animate-topple mb-12 origin-[70%_100%]">
        <ChessPiece type="king" className="size-36 sm:size-44" />
      </div>
      <p className="text-muted-foreground text-sm">{t.notFound.eyebrow}</p>
      <h1 className="font-display mt-3 text-6xl sm:text-8xl">
        {t.notFound.title}
      </h1>
      <p className="text-muted-foreground mt-5 max-w-[40ch] text-lg">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="bg-foreground text-background hover:bg-accent mt-10 inline-flex h-12 items-center rounded-full px-6 text-sm font-medium transition-colors duration-300"
      >
        {t.notFound.backHome}
      </Link>
    </section>
  );
}
