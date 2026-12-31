import type { ReactNode } from "react";

type ResultSectionProps = {
  title: string;
  text?: string;
  children?: ReactNode;
};

// One part of the result page: a heading, an optional line under it, then the content.
export function ResultSection({ title, text, children }: ResultSectionProps) {
  return (
    <section className="grid gap-5">
      <div className="grid gap-2">
        <h2 className="text-2xl">{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </section>
  );
}
