import type { MetadataRoute } from "next";
import { SITE_URL } from "~/lib/contact";

const languages = { en: SITE_URL, es: `${SITE_URL}/es` };

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(languages).map((url) => ({
    url,
    alternates: { languages },
  }));
}
