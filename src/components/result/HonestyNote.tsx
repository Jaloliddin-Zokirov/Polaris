import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Link } from "@/i18n/navigation";

// Says plainly what the result is not, and points to the page that explains the method.
export function HonestyNote() {
  const t = useTranslations("Result.honesty");

  return (
    <Card as="section" variant="raised" className="grid gap-3">
      <h2 className="text-xl">{t("title")}</h2>
      <p>{t("text")}</p>
      <p>
        <Link
          href="/about"
          className="rounded-sm text-accent underline underline-offset-4 transition hover:text-accent-strong"
        >
          {t("link")}
        </Link>
      </p>
    </Card>
  );
}
