"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type TooltipProps = {
  // The explanation shown in the bubble.
  content: ReactNode;
  // The word or icon the tooltip belongs to. It is rendered inside a button.
  children: ReactNode;
};

const TRIGGER =
  "cursor-help rounded-sm text-left underline decoration-star-muted decoration-dotted underline-offset-4";

// An invisible box above the trigger, centred on it. Its padding is the gap to the trigger and to
// the screen edges; because the gap is part of the box, the mouse can cross it without closing.
const BUBBLE_AREA =
  "absolute bottom-full left-1/2 z-10 w-max max-w-tooltip -translate-x-1/2 px-2 pb-2";

const BUBBLE =
  "block rounded-md border border-line-strong bg-raised px-3 py-2 text-left text-sm text-star " +
  "shadow-raised transition duration-base starting:translate-y-1 starting:opacity-0";

// Runs when the bubble appears: moves it sideways if it would stick out of the screen.
function keepOnScreen(bubbleArea: HTMLSpanElement | null) {
  if (!bubbleArea) return;

  const { left, right } = bubbleArea.getBoundingClientRect();
  const screenWidth = document.documentElement.clientWidth;
  const shift = left < 0 ? -left : Math.min(0, screenWidth - right);

  bubbleArea.style.left = `calc(50% + ${shift}px)`;
}

// Opens on hover, keyboard focus and tap. Closes on Escape, on leaving and on a tap elsewhere.
export function Tooltip({ content, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const bubbleId = useId();

  // On a touch screen there is no "mouse leave", so a tap outside has to close the bubble.
  useEffect(() => {
    if (!open) return;

    function closeOnOutsidePress(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [open]);

  return (
    <span
      ref={wrapperRef}
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        aria-describedby={open ? bubbleId : undefined}
        onClick={() => setOpen(true)}
        className={TRIGGER}
      >
        {children}
      </button>
      {open && (
        <span ref={keepOnScreen} className={BUBBLE_AREA}>
          <span id={bubbleId} role="tooltip" className={BUBBLE}>
            {content}
          </span>
        </span>
      )}
    </span>
  );
}
