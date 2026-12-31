import { useTranslations } from "next-intl";
import { useListFormat } from "@/i18n/useListFormat";
import { Card } from "@/components/ui/Card";
import type { FieldGroup } from "@/engine/matching";
import type { FieldNames } from "./logic/loadFieldNames";

type FurtherFieldsProps = {
  fields: readonly FieldGroup[];
  names: FieldNames;
};

// The weakest fits, said kindly: no rank, no label, only what the work is.
export function FurtherFields({ fields, names }: FurtherFieldsProps) {
  const t = useTranslations("Result.fields");
  const formatList = useListFormat();

  return (
    <Card className="py-2 sm:py-3">
      <ul className="divide-y divide-line">
        {fields.map(({ familyId, neighbours }) => (
          <li key={familyId} className="grid gap-0.5 py-3">
            <span className="font-medium text-star">{names[familyId].name}</span>
            <span className="text-sm">{names[familyId].description}</span>
            {neighbours.length > 0 && (
              <span className="text-sm text-star-muted">
                {t("neighbours", { fields: formatList(neighbours.map((id) => names[id].name)) })}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
