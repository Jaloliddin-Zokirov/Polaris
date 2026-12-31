"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { joinClasses } from "./classNames";

// Each language names itself, so these are not translated.
const LANGUAGE_NAMES = { en: "English", uz: "Özbekça", ru: "Русский" } as const;
// Phones have no room for the full names next to the site name.
const SHORT_NAMES = { en: "EN", uz: "UZ", ru: "RU" } as const;

const LINK = "flex min-h-9 items-center rounded-pill px-3 text-sm font-medium transition";

export function LanguageSwitcher() {
  const t = useTranslations("LanguageSwitcher");
  const currentLocale = useLocale();
  const pathname = usePathname(); // without the locale prefix, e.g. "/about"

  return (
    <nav aria-label={t("label")}>
      <ul className="flex rounded-pill border border-line bg-surface p-1">
        {routing.locales.map((locale) => {
          const isCurrent = locale === currentLocale;

          return (
            <li key={locale}>
              <Link
                href={pathname}
                locale={locale}
                lang={locale}
                aria-current={isCurrent ? "true" : undefined}
                className={joinClasses(
                  LINK,
                  isCurrent ? "bg-raised text-star" : "text-star-muted hover:text-star",
                )}
              >
                <span aria-hidden="true" className="sm:hidden">
                  {SHORT_NAMES[locale]}
                </span>
                <span className="max-sm:sr-only">{LANGUAGE_NAMES[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
