"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { World } from "@/worlds/types";
import { useViewerStore, ViewerProvider } from "./logic/useViewer";
import { Reveal } from "./Reveal";

type ResultGateProps = {
  world: World;
  code: string;
  // Names of the world's three counters, for the reveal.
  supplies: string[];
  // The result itself, rendered on the server.
  children: ReactNode;
};

// After the reveal the result fades in and rises a little, like a new scene of the game.
const ENTER = "transition duration-slow starting:translate-y-6 starting:opacity-0";

// Stands in front of the result: a player who has just finished sees the reveal first. Everyone
// else, and every later visit, gets the result at once. It also tells the parts of the page
// below whether the viewer is the owner (ViewerBanner, NextSteps).
export function ResultGate({ world, code, supplies, children }: ResultGateProps) {
  const { viewer, finishReveal } = useViewerStore(world, code);
  const [cameFromReveal, setCameFromReveal] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // The button that ended the reveal is gone, so the keyboard focus moves to the result's title.
  useEffect(() => {
    if (cameFromReveal) resultRef.current?.querySelector("h1")?.focus();
  }, [cameFromReveal]);

  if (viewer.needsReveal) {
    return (
      <Reveal
        supplies={supplies}
        onDone={() => {
          finishReveal();
          setCameFromReveal(true);
        }}
      />
    );
  }

  return (
    <ViewerProvider value={viewer}>
      <div ref={resultRef} className={cameFromReveal ? ENTER : undefined}>
        {children}
      </div>
    </ViewerProvider>
  );
}
