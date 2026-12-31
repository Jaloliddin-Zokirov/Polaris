"use client";

import { useEffect, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { ProgressDots } from "@/components/ui/ProgressDots";

type RevealProps = {
  // Names of the world's three counters: "Coins", "Water", "Trust".
  supplies: string[];
  onDone: () => void;
};

// The message keys of the three parts (Result.reveal in messages/).
const PARTS = [
  { title: "title1", text: "text1" },
  { title: "title2", text: "text2" },
  { title: "title3", text: "text3" },
] as const;

// Each part fades in and rises a little (motion rules: components/ui/README.md). Under reduced
// motion the global rule in base.css makes the change instant.
const ENTER = "transition duration-slow starting:translate-y-6 starting:opacity-0";

// The moment the game admits what it was watching. Three short parts at the player's own pace:
// nothing advances by itself, and "Skip" leads straight to the result.
export function Reveal({ supplies, onDone }: RevealProps) {
  const t = useTranslations("Result.reveal");
  const format = useFormatter();
  const [index, setIndex] = useState(0);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const part = PARTS[index];
  const isLast = index === PARTS.length - 1;

  // A screen reader hears each new part, and the keyboard stays inside the reveal.
  useEffect(() => {
    titleRef.current?.focus();
  }, [index]);

  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-8 py-10 text-center">
      <ProgressDots
        total={PARTS.length}
        current={index + 1}
        label={t("progress", { current: index + 1, total: PARTS.length })}
      />

      {/* A fixed height, so the buttons stay where they are while the text changes. */}
      <div key={part.title} className={`grid min-h-72 content-center gap-4 ${ENTER}`}>
        <h1 ref={titleRef} tabIndex={-1} className="rounded-sm text-3xl">
          {t(part.title)}
        </h1>
        <p className="text-lg">
          {t(part.text, { supplies: format.list(supplies, { type: "conjunction" }) })}
        </p>
      </div>

      {/* Tall enough for both buttons, so the main one does not move when "Skip" goes away. */}
      <div className="grid min-h-28 content-start justify-items-center gap-2">
        <Button size="lg" onClick={() => (isLast ? onDone() : setIndex(index + 1))}>
          {t(isLast ? "show" : "continue")}
        </Button>
        {!isLast && (
          <Button variant="ghost" onClick={onDone}>
            {t("skip")}
          </Button>
        )}
      </div>
    </section>
  );
}
