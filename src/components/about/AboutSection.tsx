import type { ReactNode } from "react";

// One part of the About page: a heading, then its content.
export function AboutSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4">
      <h2 className="text-2xl">{title}</h2>
      {children}
    </section>
  );
}
