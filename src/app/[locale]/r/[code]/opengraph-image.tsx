import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { loadFieldNames } from "@/components/result/logic/loadFieldNames";
import { readResult } from "@/components/result/logic/readResult";
import { ResultCard } from "@/components/share/ResultCard";
import { SHARE_COLOURS, WORLD_ACCENTS } from "@/components/share/palette";
import { SHARE_IMAGE_SIZE, shareImage } from "@/components/share/shareImage";
import { SiteCard } from "@/components/share/SiteCard";
import { routing } from "@/i18n/routing";

export const alt = "Polaris";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

type ImageProps = { params: Promise<{ locale: string; code: string }> };

// The share image of a result, drawn from the code alone. A code that cannot be read gets the
// site's own card, so a broken link still has a preview.
export default async function Image({ params }: ImageProps) {
  const { locale: requested, code } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const t = await getTranslations({ locale });
  const siteName = t("Metadata.siteName");

  const read = readResult(code);
  if (!read.ok) {
    return shareImage(
      <SiteCard siteName={siteName} title={t("Hub.heroTitle")} text={t("Hub.heroText")} />,
    );
  }

  const { isFlat, totals, brightest, nearestFields, world } = read.result;
  const fieldNames = await loadFieldNames(locale);
  const stars = isFlat
    ? t("Result.even.title")
    : brightest.map((axis) => t(`Result.axes.${axis}.name`)).join(" · ");
  const facts = [{ label: t("ShareCard.brightest"), value: stars }];
  // An even sky can be equally far from every kind of work; then no field is named.
  if (nearestFields.length > 0) {
    facts.push({ label: t("ShareCard.field"), value: fieldNames[nearestFields[0].familyId].name });
  }

  return shareImage(
    <ResultCard
      siteName={siteName}
      heading={t("ShareCard.heading")}
      facts={facts}
      invite={t("ShareCard.invite")}
      totals={totals}
      brightest={brightest}
      colours={WORLD_ACCENTS[world.theme] ?? SHARE_COLOURS}
    />,
  );
}
