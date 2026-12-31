import { Suspense } from "react";
import { useTranslations } from "next-intl";
import { TEXT_LINK } from "@/components/ui/linkStyles";
import { Link } from "@/i18n/navigation";

// The bottom of every page.
export function SiteFooter() {
  const t = useTranslations("Site");

  return (
    <footer className="mx-auto w-full max-w-page px-4">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-sm text-star-muted">
        <p>{t("promise")}</p>
        <Suspense>
          <Link href="/about" className={TEXT_LINK}>
            {t("about")}
          </Link>
        </Suspense>
      </div>
    </footer>
  );
}
