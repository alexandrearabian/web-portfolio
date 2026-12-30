"use client";

import { memo } from "react";
import { useLanguage } from "~/contexts/LanguageContext";
import { reveal } from "~/lib/reveal";
import type { Role } from "~/lib/translations";
import { Heading, Numeral, Tech } from "../ui";

// One role, as a big-type line: the company large, with numeral, dates and
// role; summary, details and tech beside it. Everything is shown;
// recruiters shouldn't have to open anything.
function RoleRow({ item, move }: { item: Role; move: number }) {
  return (
    <li
      ref={reveal}
      data-reveal
      className="border-border grid gap-6 border-t py-10 first:border-t-0 first:pt-0 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-14"
    >
      <div>
        <div className="flex items-baseline gap-4">
          <Numeral n={move} small />
          <span className="text-muted-foreground text-sm tabular-nums">
            {item.period}
          </span>
        </div>
        <h3 className="font-display mt-3 text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.9]">
          {item.company}
        </h3>
        <p className="mt-3 text-lg font-medium">{item.role}</p>
      </div>
      <div className="max-w-[62ch] lg:pt-9">
        <p className="text-lg leading-relaxed">{item.summary}</p>
        <ul className="text-muted-foreground mt-5 space-y-3 leading-relaxed">
          {item.details.map((line, i) => (
            <li
              key={i}
              className="before:bg-accent relative pl-6 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-3"
            >
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Tech items={item.stack} />
        </div>
      </div>
    </li>
  );
}

export const Experience = memo(function Experience() {
  const { t } = useLanguage();
  const { title, roles, education } = t.experience;
  return (
    <>
      <Heading piece="bishop" title={title} />
      <ol>
        {roles.map((item, i) => (
          <RoleRow key={i} item={item} move={i + 1} />
        ))}
      </ol>

      <div
        ref={reveal}
        data-reveal
        className="border-border mt-12 grid gap-8 border-t pt-12 md:grid-cols-[14rem_1fr] md:gap-14"
      >
        <h3 className="font-display text-3xl italic">{education.title}</h3>
        <ul className="grid gap-10 sm:grid-cols-2">
          {education.items.map((item, i) => (
            <li key={i}>
              <p className="font-display text-2xl leading-snug">
                {item.degree}
              </p>
              <p className="mt-2">{item.school}</p>
              <p className="text-muted-foreground mt-1 text-sm tabular-nums">
                {item.period}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
});
