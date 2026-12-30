"use client";

import Image from "next/image";
import { memo } from "react";
import photo from "~/assets/alex.webp";
import { useLanguage } from "~/contexts/LanguageContext";
import { reveal } from "~/lib/reveal";
import { BigRow, Heading } from "../ui";

// Proper nouns stay in code; only the AI group's phrases get translated.
const SKILLS = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
  ],
  backend: [
    "Node.js",
    "Python",
    "Java",
    "C",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "Supabase",
    "Firebase",
    "Sanity",
    "Stripe",
    "REST APIs",
  ],
  cloud: ["AWS", "Google Cloud", "Azure", "Docker", "CI/CD", "Git", "GitHub"],
} as const;

// Photo, pitch and degree side by side; then the stack and languages as
// indexes in big type, one line per group and per language.
export const About = memo(function About() {
  const { t } = useLanguage();
  // The degree, for the first line (Education's first item).
  const degree = t.experience.education.items[0]!;
  const groups = [
    [t.about.groups.frontend, SKILLS.frontend],
    [t.about.groups.backend, SKILLS.backend],
    [t.about.groups.cloud, SKILLS.cloud],
    [t.about.groups.ai, t.about.aiSkills],
  ] as const;

  return (
    <>
      <Heading piece="knight" title={t.about.title} />
      <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md md:col-span-4 md:max-w-none">
          <Image
            src={photo}
            alt={t.about.photo}
            fill
            placeholder="blur"
            // Not preloaded: About is hidden behind the board on first
            // load, and the photo shouldn't compete with scripts and fonts.
            sizes="(min-width: 768px) 30vw, 24rem"
            className="object-cover object-[50%_30%]"
          />
        </div>
        <div className="md:col-span-8">
          {/* pre-line: the intro's "\n" is a line break. From md the size
              follows the screen so its first sentence stays on one line. */}
          <p className="font-display text-[1.85rem] leading-[1.2] whitespace-pre-line sm:text-[2.35rem] md:text-[clamp(1.6rem,3.3vw,2.5rem)]">
            {t.about.lead}
          </p>
          <div className="border-border mt-10 border-t pt-5">
            <p className="text-muted-foreground text-sm">
              {t.experience.education.title}
            </p>
            <p className="mt-2 text-lg font-medium">{t.about.degree}</p>
            {/* The dates on their own line on phones. */}
            <p className="text-muted-foreground mt-0.5">
              {degree.school}
              <span className="hidden md:inline">, </span>
              <span className="block tabular-nums md:inline">
                {degree.period}
              </span>
            </p>
          </div>
        </div>
      </div>

      <h3
        ref={reveal}
        data-reveal
        className="font-display mt-24 text-3xl italic"
      >
        {t.about.skills}
      </h3>
      {/* Keyed by position, here and below: switching language swaps the
          words in place. */}
      <ul className="border-border mt-6 border-y">
        {groups.map(([label, items], i) => (
          <BigRow key={i} word={label}>
            <p className="text-muted-foreground sm:text-right">
              {items.join(", ")}
            </p>
          </BigRow>
        ))}
      </ul>

      <h3
        ref={reveal}
        data-reveal
        className="font-display mt-24 text-3xl italic"
      >
        {t.about.languagesTitle}
      </h3>
      <ul className="border-border mt-6 border-y">
        {t.about.languages.map((item, i) => (
          <BigRow key={i} word={item.name}>
            <p className="text-muted-foreground sm:text-right">
              {t.about.levels[item.level]}
            </p>
          </BigRow>
        ))}
      </ul>
    </>
  );
});
