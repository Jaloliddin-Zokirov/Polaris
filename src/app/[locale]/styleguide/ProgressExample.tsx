"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ProgressDots } from "@/components/ui/ProgressDots";
import type { Samples } from "./samples";
import { Example } from "./StyleguideSection";

const TOTAL_STEPS = 10;

export function ProgressExample({ samples }: { samples: Samples }) {
  const [current, setCurrent] = useState(4);

  const label = samples.progress
    .replace("{current}", String(current))
    .replace("{total}", String(TOTAL_STEPS));

  return (
    <Example label="ProgressDots · done, current, upcoming">
      <div className="flex flex-wrap items-center gap-4">
        <ProgressDots total={TOTAL_STEPS} current={current} label={label} />
        <span className="text-sm text-star-muted">{label}</span>
      </div>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          aria-label="Previous step"
          disabled={current === 1}
          onClick={() => setCurrent(current - 1)}
        >
          ←
        </Button>
        <Button
          variant="secondary"
          aria-label="Next step"
          disabled={current === TOTAL_STEPS}
          onClick={() => setCurrent(current + 1)}
        >
          →
        </Button>
      </div>
    </Example>
  );
}
