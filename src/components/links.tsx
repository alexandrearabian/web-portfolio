"use client";

import {
  ArrowTopRightIcon,
  DownloadIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
} from "@radix-ui/react-icons";
import { useLanguage } from "~/contexts/LanguageContext";
import { GITHUB_URL, LINKEDIN_URL } from "~/lib/contact";

const CV = {
  en: { href: "/english-cv.pdf", download: "Alexandre_Arabian_CV_EN.pdf" },
  es: { href: "/spanish-cv.pdf", download: "Alexandre_Arabian_CV_ES.pdf" },
};

export function CvLink({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) {
  const { language } = useLanguage();
  return (
    <a {...CV[language]} className={className}>
      <DownloadIcon className="size-4" />
      {children}
    </a>
  );
}

// LinkedIn, GitHub and the CV as quiet icon links: the footer's links,
// and Contact's.
export function Socials() {
  const { t } = useLanguage();
  const link =
    "hover:text-accent inline-flex items-center gap-1.5 transition-colors";
  return (
    <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
      {[
        {
          href: LINKEDIN_URL,
          label: t.contact.linkedin,
          Icon: LinkedInLogoIcon,
        },
        { href: GITHUB_URL, label: t.contact.github, Icon: GitHubLogoIcon },
      ].map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            <Icon className="size-4" />
            {label}
            <ArrowTopRightIcon className="size-4" />
          </a>
        </li>
      ))}
      <li>
        <CvLink className={link}>{t.contact.cv}</CvLink>
      </li>
    </ul>
  );
}
