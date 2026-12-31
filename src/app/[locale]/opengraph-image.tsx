import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SHARE_IMAGE_SIZE, shareImage } from "@/components/share/shareImage";
import { SiteCard } from "@/components/share/SiteCard";
import { routing } from "@/i18n/routing";

export const alt = "Polaris";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// The default share image, one per language. The language is taken from the params: route
// handlers cannot read next/root-params.
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const requested = (await params).locale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale });

  return shareImage(
    <SiteCard
      siteName={t("Metadata.siteName")}
      title={t("Hub.heroTitle")}
      text={t("Hub.heroText")}
    />,
  );
}
