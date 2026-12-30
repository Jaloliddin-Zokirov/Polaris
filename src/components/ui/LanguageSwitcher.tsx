"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

// Each language names itself, so these are not translated.
const LANGUAGE_NAMES = { en: "English", uz: "O‘zbekcha", ru: "Русский" } as const;

export function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const currentLocale = useLocale();
  const pathname = usePathname(); // without the locale prefix, e.g. "/about"

  return (
    <nav aria-label={t("label")}>
      <ul className="flex gap-4">
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              lang={locale}
              aria-current={locale === currentLocale ? "true" : undefined}
              className={locale === currentLocale ? "font-bold" : "underline"}
            >
              {LANGUAGE_NAMES[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
