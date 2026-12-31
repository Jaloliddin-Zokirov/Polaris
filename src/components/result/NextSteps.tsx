"use client";

import { useTranslations } from "next-intl";
import { resetGame } from "@/components/game/state/gameStorage";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { useRouter } from "@/i18n/navigation";
import { useViewer } from "./logic/useViewer";

// Where to go from the result. The owner can play again or pick another world; a visitor is
// invited to make a journey of their own.
export function NextSteps({ worldId }: { worldId: string }) {
  const t = useTranslations("Result.next");
  const router = useRouter();
  const { isOwner } = useViewer();
  const playPath = `/play/${worldId}`;

  // The finished play is still saved, so the game would open on its last scene. Start it afresh.
  function playAgain() {
    resetGame(worldId);
    router.push(playPath);
  }

  return (
    <Card as="section" variant="accent" className="grid gap-4">
      <div className="grid gap-2">
        <h2 className="text-xl">{t(isOwner ? "ownerTitle" : "visitorTitle")}</h2>
        <p>{t(isOwner ? "ownerText" : "visitorText")}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {isOwner ? (
          <Button onClick={playAgain}>{t("again")}</Button>
        ) : (
          <ButtonLink href={playPath}>{t("start")}</ButtonLink>
        )}
        <ButtonLink href="/" variant="secondary">
          {t(isOwner ? "another" : "worlds")}
        </ButtonLink>
      </div>
    </Card>
  );
}
