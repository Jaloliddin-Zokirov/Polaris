import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Link } from "@/i18n/navigation";
import type { Samples } from "./samples";
import { Example } from "./StyleguideSection";

export function CardExamples({ samples }: { samples: Samples }) {
  const cardBody = (
    <>
      <h3 className="text-xl">{samples.cardTitle}</h3>
      <p className="mt-2">{samples.cardText}</p>
    </>
  );

  return (
    <>
      <Example label="Card · plain, raised, accent">
        <div className="grid gap-4 md:grid-cols-3">
          <Card>{cardBody}</Card>
          <Card variant="raised">{cardBody}</Card>
          <Card variant="accent">{cardBody}</Card>
        </div>
      </Example>

      <Example label="Card · interactive (hover it, or reach it with Tab)">
        <Card as="article" variant="accent" interactive className="md:max-w-reading">
          <h3 className="text-xl">
            {/* The stretched ::after makes the whole card clickable while the link stays one element. */}
            <Link href="/" className="after:absolute after:inset-0 after:rounded-lg">
              {samples.cardTitle}
            </Link>
          </h3>
          <p className="mt-2">{samples.cardText}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {samples.traits.map((trait) => (
              <Chip key={trait}>{trait}</Chip>
            ))}
          </div>
        </Card>
      </Example>

      <Example label="Chip · neutral, accent, success, danger">
        <div className="flex flex-wrap gap-2">
          <Chip>{samples.traits[0]}</Chip>
          <Chip tone="accent">{samples.traits[1]}</Chip>
          <Chip tone="success">{samples.correct}</Chip>
          <Chip tone="danger">{samples.tryAgain}</Chip>
        </div>
      </Example>
    </>
  );
}
