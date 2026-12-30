"use client";

import { memo } from "react";
import { EnvelopeClosedIcon } from "@radix-ui/react-icons";
import { useLanguage } from "~/contexts/LanguageContext";
import { EMAIL } from "~/lib/contact";
import { copyEmail } from "~/lib/copy-email";
import { Socials } from "./links";

// Ends every room but Contact: a way to reach me wherever you are.
export const Footer = memo(function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-border border-t">
      <div className="shell flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between md:py-14">
        <div>
          <p className="font-display text-3xl leading-tight sm:text-4xl">
            {t.footer.title}
          </p>
          <a
            href={`mailto:${EMAIL}`}
            onClick={copyEmail}
            className="hover:text-accent mt-3 inline-flex items-center gap-2 text-lg underline decoration-current/30 underline-offset-4 transition-colors hover:decoration-current"
          >
            <EnvelopeClosedIcon className="size-4 shrink-0" />
            {EMAIL}
          </a>
        </div>
        <Socials />
      </div>
      <div className="shell">
        <div className="text-muted-foreground border-border flex flex-col gap-1 border-t py-5 text-xs sm:flex-row sm:justify-between">
          {/* The page is built ahead of time: a new year can differ from it. */}
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Alexandre Arabian
          </p>
          <p>{t.contact.credit}</p>
        </div>
      </div>
    </footer>
  );
});
