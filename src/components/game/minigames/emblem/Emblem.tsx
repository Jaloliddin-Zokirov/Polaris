"use client";

import { useEffect, useRef, useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import { joinClasses } from "@/components/ui/classNames";
import type { MiniGameProps } from "../types";
import { ChoiceRow } from "./ChoiceRow";
import {
  COLOURS,
  EDGES,
  MOTTO_LIMIT,
  NAME_LIMIT,
  paintFlag,
  PLAIN_EMBLEM,
  SYMBOLS,
  type EmblemDesign,
  type FlagColour,
  type FlagEdge,
  type FlagSymbol,
} from "./flagDesign";
import { EmblemFlag } from "./EmblemFlag";
import { EmblemSymbol } from "./EmblemSymbol";
import { scoreEmblem } from "./scoreEmblem";
import { TextField } from "./TextField";

const COLOUR_IDS = Object.keys(COLOURS) as FlagColour[];
const SYMBOL_IDS = Object.keys(SYMBOLS) as FlagSymbol[];
const EDGE_IDS = Object.keys(EDGES) as FlagEdge[];

// Design a flag, name the group and, if you like, give it a motto.
export function Emblem({ texts, takeFocus, onComplete }: MiniGameProps<"emblem">) {
  const [design, setDesign] = useState(PLAIN_EMBLEM);
  const [changes, setChanges] = useState(0);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = performance.now();
  }, []);

  const name = design.name.trim();
  const motto = design.motto.trim();
  const ownName = name !== "" && name.toLowerCase() !== texts.defaultName.toLowerCase();
  const untouched = changes === 0 && !ownName && motto === "";

  // Picking what is already picked is not a change.
  const change = (next: EmblemDesign, picked: boolean) => {
    if (picked) return;
    setDesign(next);
    setChanges(changes + 1);
  };

  const finish = () => {
    const result = scoreEmblem({
      changes,
      seconds: (performance.now() - openedAt.current) / 1000,
      ownName,
      hasMotto: motto !== "",
    });
    onComplete(result, { ...design, name: ownName ? name : "", motto });
  };

  const swatches = (part: "field" | "symbolColour", legend: string) => (
    <ChoiceRow
      legend={legend}
      ids={COLOUR_IDS}
      selected={design[part]}
      nameOf={(id) => texts[COLOURS[id].label]}
      onSelect={(id) => change(paintFlag(design, part, id), id === design[part])}
    >
      {(id) => <span className={joinClasses("size-7 rounded-sm", COLOURS[id].swatch)} />}
    </ChoiceRow>
  );

  return (
    <SceneCard title={texts.title} text={texts.intro} takeFocus={takeFocus}>
      <EmblemFlag design={design} label={texts.preview} className="w-48 justify-self-center" />
      <TextField
        label={texts.nameLabel}
        value={design.name}
        maxLength={NAME_LIMIT}
        placeholder={texts.defaultName}
        onChange={(value) => setDesign({ ...design, name: value })}
      />
      <TextField
        label={texts.mottoLabel}
        value={design.motto}
        maxLength={MOTTO_LIMIT}
        onChange={(value) => setDesign({ ...design, motto: value })}
      />
      {swatches("field", texts.field)}
      <ChoiceRow
        legend={texts.symbol}
        ids={SYMBOL_IDS}
        selected={design.symbol}
        nameOf={(id) => texts[SYMBOLS[id]]}
        onSelect={(id) => change({ ...design, symbol: id }, id === design.symbol)}
      >
        {(id) => (
          <svg viewBox="8 2 44 36" aria-hidden className="h-7 w-9">
            <EmblemSymbol symbol={id} />
          </svg>
        )}
      </ChoiceRow>
      {swatches("symbolColour", texts.symbolColour)}
      <ChoiceRow
        legend={texts.edge}
        ids={EDGE_IDS}
        selected={design.edge}
        nameOf={(id) => texts[EDGES[id]]}
        onSelect={(id) => change({ ...design, edge: id }, id === design.edge)}
      >
        {(id) => <span className="px-2">{texts[EDGES[id]]}</span>}
      </ChoiceRow>
      <div className="flex flex-wrap gap-3">
        <Button variant={untouched ? "ghost" : "primary"} onClick={finish}>
          {untouched ? texts.keepPlain : texts.raise}
        </Button>
      </div>
    </SceneCard>
  );
}
