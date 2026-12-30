import type { Metadata } from "next";
import { locale } from "next/root-params";
import { Suspense } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { StarField } from "@/components/ui/StarField";
import { routing } from "@/i18n/routing";
import { bodyFont, displayFont } from "../fonts";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata");
  const siteName = t("siteName");

  return { title: { default: siteName, template: `%s · ${siteName}` } };
}

export default async function LocaleLayout({ children }: LayoutProps<"/[locale]">) {
  return (
    <html lang={await locale()} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <StarField />
        <NextIntlClientProvider>
          <header className="flex justify-end p-4">
            {/* On dynamic routes the current path is only known at request time. */}
            <Suspense>
              <LanguageSwitcher />
            </Suspense>
          </header>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
