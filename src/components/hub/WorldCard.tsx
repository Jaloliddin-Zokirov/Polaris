import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import type { World, WorldStory } from "@/worlds/types";
import { CaravanHorizon } from "./CaravanHorizon";
import { JourneyActions } from "./JourneyActions";

// Pictures by world id. A world without one gets a card with words only.
const PICTURES: Record<string, () => React.ReactNode> = { caravan: CaravanHorizon };

// A world that can be played.
export function WorldCard({ world, story }: { world: World; story: WorldStory }) {
  const t = useTranslations("Hub");
  const Picture = PICTURES[world.id];

  return (
    <Card as="article" variant="accent" className="grid gap-5 md:grid-cols-2 md:gap-8">
      <div data-world={world.theme} className="contents">
        {Picture && (
          <div className="h-36 overflow-hidden rounded-md bg-night sm:h-48 md:order-last md:h-full md:min-h-64">
            <Picture />
          </div>
        )}
        <div className="grid content-center justify-items-start gap-4">
          <h3 className="text-2xl">{story.title}</h3>
          <p>{story.teaser}</p>
          <div className="flex flex-wrap gap-2">
            <Chip tone="accent">{t("duration")}</Chip>
            <Chip>{t("noAccount")}</Chip>
          </div>
          <JourneyActions world={world} />
        </div>
      </div>
    </Card>
  );
}
