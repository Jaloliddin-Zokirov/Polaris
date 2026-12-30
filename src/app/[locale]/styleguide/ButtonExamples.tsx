import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Samples } from "./samples";
import { Example } from "./StyleguideSection";

const ROW = "flex flex-wrap items-center gap-3";

export function ButtonExamples({ samples }: { samples: Samples }) {
  return (
    <>
      <Example label="Button · primary, secondary, ghost · size md">
        <div className={ROW}>
          <Button>{samples.primaryAction}</Button>
          <Button variant="secondary">{samples.secondaryAction}</Button>
          <Button variant="ghost">{samples.quietAction}</Button>
        </div>
      </Example>

      <Example label="Button · size lg">
        <div className={ROW}>
          <Button size="lg">{samples.primaryAction}</Button>
          <Button size="lg" variant="secondary">
            {samples.secondaryAction}
          </Button>
        </div>
      </Example>

      <Example label="Button · disabled">
        <div className={ROW}>
          <Button disabled>{samples.primaryAction}</Button>
          <Button variant="secondary" disabled>
            {samples.secondaryAction}
          </Button>
          <Button variant="ghost" disabled>
            {samples.quietAction}
          </Button>
        </div>
      </Example>

      <Example label="ButtonLink (a link with the same look) · full width on phones">
        <ButtonLink href="/" size="lg" className="w-full sm:w-auto sm:justify-self-start">
          {samples.primaryAction}
        </ButtonLink>
      </Example>
    </>
  );
}
