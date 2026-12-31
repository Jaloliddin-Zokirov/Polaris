"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { joinClasses } from "@/components/ui/classNames";
import type { MiniGameTexts } from "@/worlds/types";
import { fillText } from "../fillText";
import { difference, loadTotals, MAX_DIFFERENCE, START_PLACES, WEIGHTS } from "./loads";

type BalanceLoadsProps = {
  texts: MiniGameTexts["cargo"];
  onDepart: (difference: number) => void;
  // The difference of the loads when they are even enough to set off, otherwise null.
  onLeave: (difference: number | null) => void;
};

// First pick a bale, then the load it should go to.
export function BalanceLoads({ texts, onDepart, onLeave }: BalanceLoadsProps) {
  const [places, setPlaces] = useState(START_PLACES);
  const [selected, setSelected] = useState<number | null>(null);
  const gap = difference(places);
  const canDepart = gap <= MAX_DIFFERENCE;
  const hasMoved = places !== START_PLACES;

  const moveTo = (load: number) => {
    setPlaces(places.map((place, bale) => (bale === selected ? load : place)));
    setSelected(null);
  };

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {loadTotals(places).map((total, load) => (
          <div key={load} className="grid content-between gap-3 rounded-md border border-line p-3">
            <h2 className="flex justify-between gap-2 text-lg">
              <span>{fillText(texts.load, { number: load + 1 })}</span>
              <span className="text-accent">{total}</span>
            </h2>
            <div className="flex min-h-11 flex-wrap gap-2">
              {WEIGHTS.map((weight, bale) =>
                places[bale] === load ? (
                  <button
                    key={bale}
                    type="button"
                    aria-pressed={selected === bale}
                    aria-label={fillText(texts.bale, { weight })}
                    onClick={() => setSelected(selected === bale ? null : bale)}
                    className={joinClasses(
                      "size-11 rounded-md border font-medium transition hover:border-accent",
                      selected === bale
                        ? "border-accent bg-accent text-on-accent"
                        : "border-line-strong bg-raised",
                    )}
                  >
                    {weight}
                  </button>
                ) : null,
              )}
            </div>
            <Button
              variant="secondary"
              // Three buttons carry the same words, so each one also names its load.
              aria-label={`${texts.moveHere}: ${fillText(texts.load, { number: load + 1 })}`}
              aria-disabled={selected === null || places[selected] === load}
              onClick={() => selected !== null && moveTo(load)}
            >
              {texts.moveHere}
            </Button>
          </div>
        ))}
      </div>
      <p role="status">
        {fillText(texts.difference, { value: gap })}{" "}
        {canDepart ? texts.goodEnough : texts.tooUneven}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button aria-disabled={!canDepart} onClick={() => canDepart && onDepart(gap)}>
          {texts.depart}
        </Button>
        <Button variant="ghost" onClick={() => onLeave(hasMoved && canDepart ? gap : null)}>
          {texts.leave}
        </Button>
      </div>
    </>
  );
}
