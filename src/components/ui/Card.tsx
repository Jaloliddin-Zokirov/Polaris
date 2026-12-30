import type { HTMLAttributes } from "react";
import { joinClasses } from "./classNames";

type CardVariant = "plain" | "raised" | "accent";

type CardProps = HTMLAttributes<HTMLElement> & {
  variant?: CardVariant;
  // For a card that is a link or holds one: it lifts a little on hover and focus.
  interactive?: boolean;
  // The HTML element to render, when a plain <div> says too little.
  as?: "div" | "article" | "section" | "li";
};

const BASE = "relative rounded-lg border p-5 sm:p-6";

const VARIANTS: Record<CardVariant, string> = {
  plain: "border-line bg-surface",
  // Sits above other content: menus, the result summary.
  raised: "border-line bg-raised shadow-raised",
  // The card to notice first. The line of light on its top edge takes the world's accent.
  accent:
    "border-accent/40 bg-surface before:absolute before:inset-x-6 before:top-0 before:h-px " +
    "before:bg-linear-to-r before:from-transparent before:via-accent before:to-transparent",
};

const INTERACTIVE =
  "transition duration-base hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised " +
  "focus-within:border-line-strong";

export function Card({
  variant = "plain",
  interactive = false,
  as: Element = "div",
  className,
  ...elementProps
}: CardProps) {
  return (
    <Element
      className={joinClasses(BASE, VARIANTS[variant], interactive && INTERACTIVE, className)}
      {...elementProps}
    />
  );
}
