"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type SceneCardProps = {
  title: string;
  text: string;
  // Move the keyboard focus to the title when the scene appears.
  takeFocus: boolean;
  // A small line above the title.
  label?: string;
  variant?: "plain" | "accent";
  children: ReactNode;
};

// The frame of every story scene: title, story text and the scene's actions.
export function SceneCard({ title, text, takeFocus, label, variant, children }: SceneCardProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The button that was pressed is gone with the old scene. Without this a keyboard or screen
  // reader user would be sent back to the top of the page after every step.
  useEffect(() => {
    if (takeFocus) titleRef.current?.focus();
  }, [takeFocus]);

  return (
    <Card as="section" variant={variant} className="grid gap-5">
      <div className="grid gap-2">
        {label && <p className="text-xs tracking-label text-accent uppercase">{label}</p>}
        <h1 ref={titleRef} tabIndex={-1} className="rounded-sm text-2xl">
          {title}
        </h1>
        <p className="text-lg">{text}</p>
      </div>
      {children}
    </Card>
  );
}
