import type { Metadata, Viewport } from "next";
import { locale } from "next/root-params";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SHARE_COLOURS } from "@/components/share/palette";
import { StarField } from "@/components/ui/StarField";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/seo/site";
import { bodyFont, displayFont } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  const siteName = t("siteName");

  return {
    // Turns the relative addresses of canonical links and share images into full ones.
    metadataBase: new URL(SITE_URL),
    title: { default: siteName, template: `%s · ${siteName}` },
  };
}

// The colour of the browser's own bars: the night sky.
export const viewport: Viewport = { themeColor: SHARE_COLOURS.night };

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <html lang={await locale()} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <StarField />
        <NextIntlClientProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
