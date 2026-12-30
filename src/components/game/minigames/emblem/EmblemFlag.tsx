import { joinClasses } from "@/components/ui/classNames";
import { COLOURS, type EmblemDesign, type FlagEdge } from "./flagDesign";
import { EmblemSymbol } from "./EmblemSymbol";

const EDGE_PATHS: Record<FlagEdge, string | null> = {
  none: null,
  frame: "M3 3h54v34H3z",
  bands: "M0 4h60M0 36h60",
};

type EmblemFlagProps = {
  design: EmblemDesign;
  // What a screen reader says. Leave it out when the name is written next to the flag.
  label?: string;
  // Sets the width; the height follows.
  className?: string;
};

export function EmblemFlag({ design, label, className }: EmblemFlagProps) {
  const edge = EDGE_PATHS[design.edge];

  return (
    <svg
      viewBox="0 0 60 40"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={joinClasses("aspect-3/2 rounded-sm border border-line-strong", className)}
    >
      <rect width="60" height="40" className={COLOURS[design.field].fill} />
      <g className={COLOURS[design.symbolColour].ink}>
        {edge && <path d={edge} fill="none" stroke="currentColor" strokeWidth="2" />}
        <EmblemSymbol symbol={design.symbol} />
      </g>
    </svg>
  );
}
