import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Link } from "@/i18n/navigation";

// The top of every page: the name of the site (the way home) and the language switcher.
export function SiteHeader() {
  const t = useTranslations("Metadata");

  return (
    <header className="mx-auto flex w-full max-w-page items-center justify-between gap-3 p-4">
      {/* On dynamic routes the current path is only known at request time. */}
      <Suspense>
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 rounded-sm font-display text-xl font-semibold text-star"
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-accent">
            <path d="M10 0Q10 10 20 10Q10 10 10 20Q10 10 0 10Q10 10 10 0Z" />
          </svg>
          {t("siteName")}
        </Link>
        <LanguageSwitcher />
      </Suspense>
    </header>
  );
}
