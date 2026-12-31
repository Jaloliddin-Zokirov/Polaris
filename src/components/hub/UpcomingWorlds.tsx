import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { UPCOMING_WORLDS } from "./announcedWorlds";

export function UpcomingWorlds() {
  const t = useTranslations("Hub");

  return (
    <ul className="grid gap-4 sm:grid-cols-3">
      {UPCOMING_WORLDS.map(({ id, sign }) => (
        <Card as="li" key={id} className="grid content-start justify-items-start gap-3">
          <svg
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="size-12 fill-none stroke-line-strong"
          >
            <path d={sign} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3 className="text-xl text-star-soft">{t(`upcoming.${id}.title`)}</h3>
          <p className="text-sm text-star-muted">{t(`upcoming.${id}.text`)}</p>
          <Chip>{t("comingSoon")}</Chip>
        </Card>
      ))}
    </ul>
  );
}
