import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { AboutSection } from "@/components/about/AboutSection";
import { BulletList } from "@/components/about/BulletList";
import { DataSource } from "@/components/about/DataSource";
import { ExternalLink } from "@/components/about/ExternalLink";
import { HowItWorks } from "@/components/about/HowItWorks";
import { Card } from "@/components/ui/Card";
import { TEXT_LINK } from "@/components/ui/linkStyles";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/seo/pageMetadata";

const PORTFOLIO_URL = "https://jzzdev.uz";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("About");
  const meta = await getTranslations("Metadata");

  return pageMetadata({
    locale: await getLocale(),
    path: "/about",
    title: t("title"),
    description: meta("description.about"),
  });
}

export default function AboutPage() {
  const t = useTranslations("About");
  const limits = [
    t("limits.notATest"),
    t("limits.interestsOnly"),
    t("limits.noMarket"),
    t("limits.oneEvening"),
    t("limits.steerable"),
    t("limits.coarse"),
    t("limits.advice"),
  ];

  return (
    <main className="mx-auto flex w-full max-w-reading flex-1 flex-col gap-12 px-4 pt-4 pb-16">
      <div className="grid gap-4">
        <h1 className="text-3xl">{t("heading")}</h1>
        <p className="text-lg">{t("lead")}</p>
        {/* The page gives the surprise away, so it says so before doing it. */}
        <Card variant="raised" className="grid gap-2">
          <p className="font-medium text-star">{t("spoiler.title")}</p>
          <p>{t("spoiler.text")}</p>
          <p>
            <Link href="/" className={TEXT_LINK}>
              {t("spoiler.link")}
            </Link>
          </p>
        </Card>
      </div>

      <HowItWorks />

      <AboutSection title={t("limits.title")}>
        <p>{t("limits.intro")}</p>
        <BulletList items={limits} />
      </AboutSection>

      <DataSource />

      <AboutSection title={t("privacy.title")}>
        <p>{t("privacy.intro")}</p>
        <p>{t("privacy.link")}</p>
        <p>{t("privacy.storage")}</p>
        <p>{t("privacy.server")}</p>
      </AboutSection>

      <AboutSection title={t("maker.title")}>
        <p>
          {t.rich("maker.text", {
            portfolio: (words) => <ExternalLink href={PORTFOLIO_URL}>{words}</ExternalLink>,
          })}
        </p>
      </AboutSection>
    </main>
  );
}
