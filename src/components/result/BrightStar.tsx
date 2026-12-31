import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import type { Axis } from "@/engine/types";
import type { WorldStory } from "@/worlds/types";
import type { Moments } from "./logic/moments";

type BrightStarProps = {
  axis: Axis;
  moments: Moments;
  // The texts of the world that was played: the moments quote them.
  story: WorldStory;
};

// One of the player's strongest axes, explained with what they actually did on the journey.
export function BrightStar({ axis, moments, story }: BrightStarProps) {
  const t = useTranslations("Result");
  // "5 of them, 5 times as your very first move" reads badly, so that case has its own sentence.
  const alwaysFirst = moments.picked > 1 && moments.pickedFirst === moments.picked;
  const challengeTitle = moments.miniGame && story.miniGames?.[moments.miniGame]?.title;

  return (
    <Card as="li" variant="accent" className="grid gap-4">
      <div className="grid gap-1">
        <h3 className="text-xl">{t(`axes.${axis}.name`)}</h3>
        <p>{t(`axes.${axis}.text`)}</p>
      </div>

      <div className="grid gap-3 border-t border-line pt-4 text-sm">
        <p>
          {t(alwaysFirst ? "brightest.pickedAlwaysFirst" : "brightest.picked", {
            offered: moments.offered,
            picked: moments.picked,
            first: moments.pickedFirst,
          })}
        </p>

        {moments.actions.length > 0 && (
          <div className="grid gap-2">
            <p className="text-xs tracking-label text-accent uppercase">{t("brightest.actions")}</p>
            <ul className="grid gap-3">
              {moments.actions.map(({ sceneId, optionId }) => (
                <li key={sceneId} className="grid gap-0.5 border-l-2 border-accent/50 pl-3">
                  <span className="text-star-muted">{story.scenes[sceneId]?.title}</span>
                  <span className="text-star">{story.scenes[sceneId]?.options?.[optionId]}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {moments.miniGame && challengeTitle && (
          <p>{t(`challenge.${moments.miniGame}`, { title: challengeTitle })}</p>
        )}
      </div>
    </Card>
  );
}
