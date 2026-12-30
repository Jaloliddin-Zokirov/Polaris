"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { ChoiceOption } from "./ChoiceOption";
import type { Pick } from "./state/gameState";

type ChoiceTriadProps = {
  // In the order they are shown.
  options: { id: string; text: string }[];
  onConfirm: (pick: Pick) => void;
};

// "Time for two of three": pick what to do first, then second, then confirm.
// Pressing a picked action again takes it back.
export function ChoiceTriad({ options, onConfirm }: ChoiceTriadProps) {
  const t = useTranslations("Game");
  const [picked, setPicked] = useState<string[]>([]);
  const [first, second] = picked;

  function toggle(id: string) {
    if (picked.includes(id)) setPicked(picked.filter((other) => other !== id));
    else if (picked.length < 2) setPicked([...picked, id]);
  }

  const hint = [t("pickFirst"), t("pickSecond"), t("readyToConfirm")][picked.length];
  const rankLabels = [t("first"), t("second")];

  return (
    <div className="grid gap-3">
      <p className="text-sm text-star-muted">{t("twoOfThree")}</p>
      <ul className="grid gap-3">
        {options.map(({ id, text }) => (
          <li key={id}>
            <ChoiceOption
              text={text}
              rankLabel={rankLabels[picked.indexOf(id)]}
              blocked={picked.length === 2 && !picked.includes(id)}
              onPress={() => toggle(id)}
            />
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="text-sm text-star-muted">
        {hint}
      </p>
      <Button disabled={!second} onClick={() => onConfirm({ first, second })}>
        {t("confirm")}
      </Button>
    </div>
  );
}
