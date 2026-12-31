import { useTranslations } from "next-intl";
import { useListFormat } from "@/i18n/useListFormat";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import type { FieldGroup } from "@/engine/matching";
import type { FieldNames } from "./logic/loadFieldNames";

type FieldCardProps = {
  // Place in the ranking, from 1.
  rank: number;
  field: FieldGroup;
  names: FieldNames;
  // False for a flat profile: its matches say too little for a label such as "close match".
  showStrength: boolean;
};

// One of the best-fitting kinds of work: its rank, a strength label in words (never a percentage),
// what the work is and a few example jobs.
export function FieldCard({ rank, field, names, showStrength }: FieldCardProps) {
  const t = useTranslations("Result");
  const formatList = useListFormat();
  const { name, description, occupations } = names[field.familyId];

  return (
    <Card as="li" className="grid gap-3">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="flex items-baseline gap-3 text-xl">
          {/* The list is ordered, so a screen reader already says the place. */}
          <span aria-hidden="true" className="text-accent">
            {rank}
          </span>
          {name}
        </h3>
        {showStrength && (
          <Chip tone={field.strength === "strong" ? "accent" : "neutral"}>
            {t(`strength.${field.strength}`)}
          </Chip>
        )}
      </div>

      <p>{description}</p>

      <div className="grid gap-1 text-sm">
        <p className="text-xs tracking-label text-star-muted uppercase">{t("fields.examples")}</p>
        <p className="text-star">{formatList(Object.values(occupations), "unit")}</p>
      </div>

      {field.neighbours.length > 0 && (
        <p className="text-sm text-star-muted">
          {t("fields.neighbours", {
            fields: formatList(field.neighbours.map((id) => names[id].name)),
          })}
        </p>
      )}
    </Card>
  );
}
