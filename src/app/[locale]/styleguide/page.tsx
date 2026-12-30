import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useLocale } from "next-intl";
import { ButtonExamples } from "./ButtonExamples";
import { CardExamples } from "./CardExamples";
import { ColorSection } from "./ColorSection";
import { MiniGameExamples } from "./MiniGameExamples";
import { ModalExample } from "./ModalExample";
import { MotionSection } from "./MotionSection";
import { ProgressExample } from "./ProgressExample";
import { SAMPLES } from "./samples";
import { ShapeSection } from "./ShapeSection";
import { ExampleLabel, StyleguideSection } from "./StyleguideSection";
import { TooltipExamples } from "./TooltipExamples";
import { TypeSection } from "./TypeSection";
import { WorldScope } from "./WorldScope";

export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false },
};

// The visual reference of the design system: every token and every base component in one place.
// It exists only while developing; the built site answers this address with "not found".
export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  const samples = SAMPLES[useLocale()];

  return (
    <WorldScope>
      <header className="grid max-w-reading gap-4">
        <ExampleLabel>Design system · night-sky atlas</ExampleLabel>
        <h1 className="text-3xl sm:text-4xl">{samples.heading}</h1>
        <p className="text-lg">{samples.lead}</p>
      </header>

      <ColorSection />
      <TypeSection samples={samples} />
      <ShapeSection />
      <MotionSection />

      <StyleguideSection
        title="Components"
        note="src/components/ui. Try each one with the mouse, with Tab and on a phone."
      >
        <div className="grid gap-10">
          <ButtonExamples samples={samples} />
          <CardExamples samples={samples} />
          <ProgressExample samples={samples} />
          <ModalExample samples={samples} />
          <TooltipExamples samples={samples} />
        </div>
      </StyleguideSection>

      <StyleguideSection
        title="Mini-games"
        note="src/components/game/minigames. Play each with the mouse, the keyboard and on a phone."
      >
        <div className="grid gap-10">
          <MiniGameExamples />
        </div>
      </StyleguideSection>
    </WorldScope>
  );
}
