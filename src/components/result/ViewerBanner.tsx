"use client";

import { useTranslations } from "next-intl";
import { EmblemFlag } from "@/components/game/minigames/emblem/EmblemFlag";
import { Card } from "@/components/ui/Card";
import { useViewer } from "./logic/useViewer";

type ViewerBannerProps = {
  // The name of a flag that the player did not name themselves.
  defaultFlagName: string;
};

// The line above the result. A visitor is told that it is someone else's; the owner sees the
// flag they made on the way. The flag lives in the saved play, not in the code, so a shared
// link never shows it.
export function ViewerBanner({ defaultFlagName }: ViewerBannerProps) {
  const t = useTranslations("Result.visitor");
  const { isOwner, emblem } = useViewer();

  if (!isOwner) {
    return (
      <Card variant="raised" className="grid gap-1">
        <p className="font-medium text-star">{t("title")}</p>
        <p className="text-sm">{t("text")}</p>
      </Card>
    );
  }

  if (!emblem) return null;

  return (
    <div className="flex items-center gap-3">
      <EmblemFlag design={emblem} className="w-14 shrink-0" />
      <p className="grid min-w-0 wrap-anywhere">
        <span className="font-medium text-star">{emblem.name || defaultFlagName}</span>
        {emblem.motto && <span className="text-sm text-star-muted">{emblem.motto}</span>}
      </p>
    </div>
  );
}
