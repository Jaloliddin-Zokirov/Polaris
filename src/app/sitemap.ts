import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageAlternates } from "@/seo/alternates";
import { SITE_URL } from "@/seo/site";
import { WORLDS } from "@/worlds";

// Every page that search engines should list, in every language. Results are left out: they are
// `noindex`.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", ...WORLDS.map((world) => `/play/${world.id}`)];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: languageAlternates(path, SITE_URL) },
    })),
  );
}
