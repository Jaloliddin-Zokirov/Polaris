"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { World } from "@/worlds/types";
import { readJourney, type Journey } from "./logic/journey";

// The server cannot see the browser's storage, so it always offers a new journey.
const newJourney = (): Journey => "new";

// Follows a play made in another tab. Coming back within this tab reads the save again by itself.
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

// The button of a world card: start, continue or see the result.
export function JourneyActions({ world }: { world: World }) {
  const t = useTranslations("Hub.journey");
  const journey = useSyncExternalStore(subscribe, () => readJourney(world), newJourney);
  const playPath = `/play/${world.id}`;

  const [note, label, href] =
    journey === "new"
      ? [null, t("start"), playPath]
      : journey === "underway"
        ? [t("underway"), t("continue"), playPath]
        : [t("finished"), t("seeResult"), `/r/${journey.slice("finished:".length)}`];

  return (
    <div className="grid justify-items-start gap-3">
      {note && <p className="font-medium text-star">{note}</p>}
      <ButtonLink href={href} size="lg" className="max-sm:w-full">
        {label}
      </ButtonLink>
    </div>
  );
}
