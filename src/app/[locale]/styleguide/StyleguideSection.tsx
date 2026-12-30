import type { ReactNode } from "react";

type StyleguideSectionProps = {
  title: string;
  // One line on what the section shows and where its values live.
  note: string;
  children: ReactNode;
};

// One titled block of the styleguide. The titles are in English on purpose: this page is a tool
// for whoever maintains the site, not something a player sees.
export function StyleguideSection({ title, note, children }: StyleguideSectionProps) {
  return (
    <section className="grid gap-6 border-t border-line pt-8">
      <div className="grid gap-1">
        <h2 className="text-2xl">{title}</h2>
        <p className="text-sm text-star-muted">{note}</p>
      </div>
      {children}
    </section>
  );
}

// A small uppercase caption above a group of examples.
export function ExampleLabel({ children }: { children: ReactNode }) {
  return <p className="text-xs font-medium tracking-label text-star-muted uppercase">{children}</p>;
}

// One labelled example inside a section.
export function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3">
      <ExampleLabel>{label}</ExampleLabel>
      {children}
    </div>
  );
}
