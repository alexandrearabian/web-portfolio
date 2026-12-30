"use client";

import Image from "next/image";
import { memo, useState } from "react";
import {
  ArrowTopRightIcon,
  GitHubLogoIcon,
  GlobeIcon,
} from "@radix-ui/react-icons";
import { useLanguage } from "~/contexts/LanguageContext";
import { FEATURED, MORE, type Project } from "~/lib/projects";
import { reveal, stagger } from "~/lib/reveal";
import { cn } from "~/lib/utils";
import { Heading, LINK, Numeral, Tech } from "../ui";

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLanguage();
  return (
    <div className="relative z-10 mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
      {[
        { href: project.site, label: t.projects.live, Icon: GlobeIcon },
        { href: project.code, label: t.projects.code, Icon: GitHubLogoIcon },
      ].map(
        ({ href, label, Icon }) =>
          href && (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              // "Live site" alone says nothing in a list of links.
              aria-label={`${label}: ${project.name}`}
              className={LINK}
            >
              <Icon className="size-4" />
              {label}
              <ArrowTopRightIcon className="size-4" />
            </a>
          ),
      )}
    </div>
  );
}

// The title links to the site, and its link covers the whole project.
function Title({
  project,
  className,
}: {
  project: Project;
  className: string;
}) {
  return (
    <h3 className={cn("font-display", className)}>
      <a
        href={project.site}
        target="_blank"
        rel="noopener noreferrer"
        className="group-hover:text-accent transition-colors after:absolute after:inset-0"
      >
        {project.name}
      </a>
    </h3>
  );
}

function Kind({ project, n }: { project: Project; n: number }) {
  const { language } = useLanguage();
  return (
    <div className="flex items-baseline gap-4">
      <Numeral n={n} small />
      <span className="text-muted-foreground text-sm">
        {project.kind[language]}
      </span>
    </div>
  );
}

// A project shown large: the lead one takes the full width, its picture
// beside the text; the others stack picture over text, three to a row.
function Featured({
  project,
  n,
  lead,
}: {
  project: Project;
  n: number;
  lead?: boolean;
}) {
  const { language } = useLanguage();
  return (
    <li
      ref={reveal}
      data-reveal
      style={lead ? undefined : stagger(n - 2)}
      className={cn(
        "group relative grid content-start gap-6",
        lead &&
          "md:col-span-3 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center md:gap-10 lg:gap-14",
      )}
    >
      <div className="border-border ease-out-expo relative aspect-[16/10] overflow-hidden rounded-md border shadow-[0_30px_60px_-36px_var(--shadow)] transition-[translate,box-shadow] duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_64px_-30px_var(--shadow)]">
        <Image
          src={project.image}
          alt=""
          fill
          placeholder="blur"
          sizes={
            lead
              ? "(min-width: 1152px) 40rem, (min-width: 768px) 58vw, 100vw"
              : "(min-width: 1152px) 22rem, (min-width: 768px) 32vw, 100vw"
          }
          className="ease-out-expo object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div>
        <Kind project={project} n={n} />
        <Title
          project={project}
          className={
            lead
              ? "mt-3 text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.9]"
              : "mt-2 text-4xl leading-none md:text-3xl lg:text-4xl"
          }
        />
        <p
          className={cn("mt-4 leading-relaxed", lead && "max-w-[46ch] text-lg")}
        >
          {project.line[language]}
        </p>
        <div className="mt-4">
          <Tech items={project.stack} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

// The rest, as an index. On desktop, the one you hover shows on the right
// as a link preview, the card a messaging app draws for a shared URL. On
// phones each row carries a small thumbnail instead.
function Index({
  projects,
  from,
}: {
  projects: readonly Project[];
  from: number;
}) {
  const { language } = useLanguage();
  const [active, setActive] = useState(0);
  const shown = projects[active]!;

  return (
    <div className="mt-8 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16">
      <ol>
        {projects.map((project, i) => (
          <li
            key={project.name}
            ref={reveal}
            data-reveal
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="group border-border relative border-b py-8 first:pt-0 last:border-b-0"
          >
            <Kind project={project} n={from + i} />
            <Title
              project={project}
              className={cn(
                "mt-2 text-3xl leading-[1.1] transition-colors sm:text-4xl",
                i === active && "md:text-accent",
              )}
            />
            <div className="border-border relative mt-4 aspect-[16/10] overflow-hidden rounded-md border md:hidden">
              <Image
                src={project.image}
                alt=""
                fill
                placeholder="blur"
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-3 max-w-[54ch] leading-relaxed">
              {project.line[language]}
            </p>
            <div className="mt-2">
              <Tech items={project.stack} />
            </div>
            <ProjectLinks project={project} />
          </li>
        ))}
      </ol>

      {/* The preview is a link to the site it shows. Hidden from assistive
          tech and the tab order: each row already links to the same place. */}
      <aside aria-hidden className="hidden md:block">
        <a
          href={shown.site}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          className="group bg-card border-border sticky top-28 block overflow-hidden rounded-md border shadow-[0_30px_60px_-30px_var(--shadow)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_36px_64px_-28px_var(--shadow)]"
        >
          {/* Every picture is stacked. The new one fades and settles in on
              top while the old one stays solid beneath, so the page never
              shows through between them. */}
          <div className="relative aspect-[16/10] overflow-hidden">
            {projects.map((project, i) => (
              <Image
                key={project.name}
                src={project.image}
                alt=""
                fill
                placeholder="blur"
                sizes="27rem"
                className={cn(
                  "object-cover transition-[opacity,scale]",
                  i === active
                    ? "ease-out-expo z-10 duration-500"
                    : "scale-[1.04] opacity-0 delay-500 duration-0",
                )}
              />
            ))}
          </div>
          <div className="flex items-end justify-between gap-4 p-5">
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs">
                {new URL(shown.site).hostname.replace(/^www\./, "")}
              </p>
              <p className="font-display group-hover:text-accent mt-1 text-2xl transition-colors">
                {shown.name}
              </p>
            </div>
            <ArrowTopRightIcon className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </a>
      </aside>
    </div>
  );
}

export const Work = memo(function Work() {
  const { t } = useLanguage();
  return (
    <>
      <Heading piece="rook" title={t.projects.title} intro={t.projects.intro} />
      <ol className="grid gap-x-8 gap-y-16 md:grid-cols-3 md:gap-y-20">
        {FEATURED.map((project, i) => (
          <Featured
            key={project.name}
            project={project}
            n={i + 1}
            lead={i === 0}
          />
        ))}
      </ol>
      <h3
        ref={reveal}
        data-reveal
        className="font-display border-border mt-24 border-t pt-12 text-3xl italic"
      >
        {t.projects.more}
      </h3>
      <Index projects={MORE} from={FEATURED.length + 1} />
    </>
  );
});
