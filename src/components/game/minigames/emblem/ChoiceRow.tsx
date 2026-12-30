import type { ReactNode } from "react";
import { joinClasses } from "@/components/ui/classNames";

type ChoiceRowProps<Id extends string> = {
  legend: string;
  ids: readonly Id[];
  selected: Id;
  // The name of a choice, for screen readers and the mouse.
  nameOf: (id: Id) => string;
  onSelect: (id: Id) => void;
  // The picture or word inside the button.
  children: (id: Id) => ReactNode;
};

// One property of the emblem: a row of toggle buttons of which exactly one is on.
export function ChoiceRow<Id extends string>({
  legend,
  ids,
  selected,
  nameOf,
  onSelect,
  children,
}: ChoiceRowProps<Id>) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm text-star-muted">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {ids.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === selected}
            aria-label={nameOf(id)}
            title={nameOf(id)}
            onClick={() => onSelect(id)}
            className={joinClasses(
              "grid min-h-11 min-w-11 place-items-center rounded-md border-2 p-1 text-sm transition",
              id === selected
                ? "border-accent bg-accent/10"
                : "border-line hover:border-line-strong",
            )}
          >
            {children(id)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
