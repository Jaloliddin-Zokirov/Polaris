import { joinClasses } from "./classNames";

type ProgressDotsProps = {
  total: number;
  // The step in progress, counted from 1. Steps before it are shown as done.
  current: number;
  // Read by screen readers instead of the dots, e.g. "Scene 3 of 10".
  label: string;
  className?: string;
};

const DOT = "h-2 rounded-pill transition-all duration-base";

const DOT_STATES = {
  done: "w-2 bg-accent/60",
  current: "w-6 bg-accent shadow-glow",
  upcoming: "w-2 bg-line-strong/60",
};

function dotState(step: number, current: number): keyof typeof DOT_STATES {
  if (step < current) return "done";
  return step === current ? "current" : "upcoming";
}

// Where the player is in a short, fixed number of steps.
export function ProgressDots({ total, current, label, className }: ProgressDotsProps) {
  const steps = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <div
      role="img"
      aria-label={label}
      className={joinClasses("flex items-center gap-1 sm:gap-1.5", className)}
    >
      {steps.map((step) => (
        <span key={step} className={joinClasses(DOT, DOT_STATES[dotState(step, current)])} />
      ))}
    </div>
  );
}
