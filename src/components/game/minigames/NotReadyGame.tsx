"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { MiniGameProps } from "./types";

// Stand-in for a mini-game that is not built yet, so a world can be played to the end.
export function NotReadyGame({ onComplete }: Pick<MiniGameProps, "onComplete">) {
  const t = useTranslations("Game");

  return (
    <Card className="grid justify-items-start gap-4">
      <p>{t("miniGameNotReady")}</p>
      <Button onClick={() => onComplete(0)}>{t("continue")}</Button>
    </Card>
  );
}
