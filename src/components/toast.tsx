"use client";

import { CheckIcon } from "@radix-ui/react-icons";
import { useLanguage } from "~/contexts/LanguageContext";
import { useEmailCopied } from "~/lib/copy-email";
import { cn } from "~/lib/utils";

// Confirms the address was copied to the clipboard. The pill is always
// there so it can fade both ways; screen readers get their own text, only
// when there's something to say.
export function CopiedToast() {
  const { t } = useLanguage();
  const copied = useEmailCopied();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <p aria-live="polite" className="sr-only">
        {copied && t.contact.copied}
      </p>
      <p
        aria-hidden
        className={cn(
          "bg-foreground text-background ease-out-expo flex items-center gap-2 rounded-full py-2.5 pr-5 pl-4 text-sm font-medium transition-[opacity,translate,visibility] duration-300",
          !copied && "invisible translate-y-3 opacity-0",
        )}
      >
        <CheckIcon className="text-brass size-4" />
        {t.contact.copied}
      </p>
    </div>
  );
}
