"use client";

import { memo } from "react";
import { CheckIcon, CopyIcon } from "@radix-ui/react-icons";
import { useLanguage } from "~/contexts/LanguageContext";
import { EMAIL } from "~/lib/contact";
import { copyEmail, useEmailCopied } from "~/lib/copy-email";
import { Socials } from "../links";
import { Heading } from "../ui";

export const Contact = memo(function Contact() {
  const { t } = useLanguage();
  const copied = useEmailCopied();
  return (
    <>
      <Heading piece="queen" title={t.contact.title} />
      {/* Desktop: the pitch on the left; the address (the one big thing
          to take away) and the footer's links on the right. Stacked on
          mobile. */}
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="max-w-[42ch] text-xl leading-relaxed">
            {t.contact.body}
          </p>
          <p className="text-muted-foreground mt-8">{t.contact.location}</p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-muted-foreground text-sm">
            {t.contact.emailLabel}
          </p>
          <div className="mt-2 flex items-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              onClick={copyEmail}
              className="font-display hover:text-accent min-w-0 truncate text-[clamp(1.6rem,5vw,3rem)] leading-tight underline decoration-current/20 decoration-1 underline-offset-[0.2em] transition-colors hover:decoration-current lg:text-[2.6rem]"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={t.contact.copy}
              title={t.contact.copy}
              className="text-muted-foreground hover:text-foreground border-border grid size-10 shrink-0 place-items-center rounded-full border transition-colors"
            >
              {copied ? (
                <CheckIcon className="text-accent size-4" />
              ) : (
                <CopyIcon className="size-4" />
              )}
            </button>
          </div>
          <div className="border-border mt-8 border-t pt-6">
            <Socials />
          </div>
        </div>
      </div>

      <p className="border-border text-muted-foreground mt-24 border-t pt-6 text-xs">
        {t.contact.credit}
      </p>
    </>
  );
});
