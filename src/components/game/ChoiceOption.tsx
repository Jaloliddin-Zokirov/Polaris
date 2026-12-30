import { joinClasses } from "@/components/ui/classNames";

type ChoiceOptionProps = {
  text: string;
  // "First" or "Second" when the action is picked.
  rankLabel: string | undefined;
  // Two other actions are already picked.
  blocked: boolean;
  onPress: () => void;
};

const BASE =
  "flex min-h-14 w-full items-center justify-between gap-3 rounded-md border px-4 py-3 text-left " +
  "text-star transition";

// One of the three actions. A blocked one stays focusable, so it can still be read.
export function ChoiceOption({ text, rankLabel, blocked, onPress }: ChoiceOptionProps) {
  return (
    <button
      type="button"
      aria-pressed={rankLabel !== undefined}
      aria-disabled={blocked}
      onClick={onPress}
      className={joinClasses(
        BASE,
        rankLabel ? "border-accent bg-accent/10" : "border-line-strong bg-raised",
        blocked ? "opacity-40" : "hover:border-accent",
      )}
    >
      <span>{text}</span>
      {rankLabel && (
        <span className="shrink-0 rounded-pill bg-accent px-3 py-1 text-sm font-medium text-on-accent">
          {rankLabel}
        </span>
      )}
    </button>
  );
}
