"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { joinClasses } from "./classNames";

// Each language names itself, so these are not translated.
const LANGUAGE_NAMES = { en: "English", uz: "Özbekça", ru: "Русский" } as const;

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
                {LANGUAGE_NAMES[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
