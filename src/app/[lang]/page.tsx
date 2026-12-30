import { EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from "~/lib/contact";
import { translations } from "~/lib/translations";

import HomePage from "./home";

const { about, experience } = translations.en;
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Alexandre Arabian",
  url: SITE_URL,
  jobTitle: "Software Engineer",
  email: `mailto:${EMAIL}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barcelona",
    addressCountry: "ES",
  },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  alumniOf: experience.education.items.map((item) => ({
    "@type": "EducationalOrganization",
    name: item.school,
  })),
  knowsLanguage: about.languages.map((item) => item.name),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escaped so no string in it can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage />
    </>
  );
}
