import { joinClasses } from "./classNames";

// Shared by Button (a real <button>) and ButtonLink (a link that looks the same).

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "lg";

// A disabled button still receives the mouse, so it can show the "not allowed" cursor (the cursor
// rules are in src/styles/base.css). That is why hover and press styles start with `not-disabled:`.
const BASE =
  "inline-flex items-center justify-center gap-2 rounded-pill text-center font-medium select-none " +
  "transition not-disabled:active:scale-98 active:duration-instant " +
  "disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";

const VARIANTS: Record<ButtonVariant, string> = {
  // The one main action of a screen.
  primary:
    "bg-accent text-on-accent not-disabled:hover:bg-accent-strong not-disabled:hover:shadow-glow",
  // Any other action.
  secondary:
    "border border-line-strong bg-surface text-star " +
    "not-disabled:hover:border-accent not-disabled:hover:bg-raised",
  // Quiet action inside text or next to a stronger button.
  ghost: "text-accent not-disabled:hover:bg-accent/10",
};

// Both sizes are at least 44 px tall, the comfortable minimum for a finger.
const SIZES: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2 text-base",
  lg: "min-h-14 px-8 py-3 text-lg",
};

export function buttonClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return joinClasses(BASE, VARIANTS[variant], SIZES[size], className);
}
