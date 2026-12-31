import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SHARE_IMAGE_SIZE } from "@/components/share/shareImage";
import { languageAlternates } from "./alternates";

type PageMetadataInput = {
  locale: string;
  // The address without the language: "" for the hub, "/about".
  path: string;
  title: string;
  description: string;
};

// Link previews want a language together with a country.
const OPEN_GRAPH_LOCALES: Record<string, string> = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

// The metadata of a page that search engines should list.
export async function pageMetadata(input: PageMetadataInput): Promise<Metadata> {
  const { locale, path, title, description } = input;
  const t = await getTranslations("Metadata");
  const url = `/${locale}${path}`;
  // Named here because a page's own `openGraph` replaces the one that holds the image of
  // app/[locale]/opengraph-image.tsx.
  const image = { url: `/${locale}/opengraph-image`, ...SHARE_IMAGE_SIZE, alt: t("siteName") };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: t("siteName"),
      type: "website",
      locale: OPEN_GRAPH_LOCALES[locale],
      images: [image],
    },
  };
}
