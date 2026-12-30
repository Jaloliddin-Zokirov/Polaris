"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { ExampleLabel } from "./StyleguideSection";

// "" is the site's own accent; the others are the worlds from src/styles/worlds.css.
const ACCENTS = [
  { world: "", name: "Site (starlight)" },
  { world: "caravan", name: "Caravan" },
];

// The <main> of the styleguide. Switching the accent here recolours the whole page, sky included,
// exactly as a world page does with `data-world` on its <main>.
export function WorldScope({ children }: { children: ReactNode }) {
  const [world, setWorld] = useState("");

  return (
    <main
      data-world={world || undefined}
      className="mx-auto grid w-full max-w-page gap-12 px-4 pt-4 pb-24"
    >
      <div className="grid gap-2">
        <ExampleLabel>Accent</ExampleLabel>
        <div className="flex flex-wrap gap-2">
          {ACCENTS.map((accent) => (
            <Button
              key={accent.world}
              variant={accent.world === world ? "primary" : "secondary"}
              aria-pressed={accent.world === world}
              onClick={() => setWorld(accent.world)}
            >
              {accent.name}
            </Button>
          ))}
        </div>
      </div>
      {children}
    </main>
  );
}
