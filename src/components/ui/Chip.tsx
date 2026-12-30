import type { ComponentProps } from "react";
import { joinClasses } from "./classNames";

type ChipTone = "neutral" | "accent" | "success" | "danger";

type ChipProps = ComponentProps<"span"> & {
  tone?: ChipTone;
};

const BASE = "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-sm font-medium";

const TONES: Record<ChipTone, string> = {
  neutral: "border-line bg-raised text-star-soft",
  accent: "border-accent/40 bg-accent/10 text-accent",
  success: "border-success/40 bg-success/10 text-success",
  danger: "border-danger/40 bg-danger/10 text-danger",
};

// A short label: a trait, a tag, the outcome of a mini-game. It is not clickable.
export function Chip({ tone = "neutral", className, ...spanProps }: ChipProps) {
  return <span className={joinClasses(BASE, TONES[tone], className)} {...spanProps} />;
}
