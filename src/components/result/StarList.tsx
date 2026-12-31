import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/Card";
import type { Axis } from "@/engine/types";

// A plain list of axes with their name and one sentence: the quieter stars of a profile, or all
// six when the profile is flat.
export function StarList({ axes }: { axes: readonly Axis[] }) {
  const t = useTranslations("Result.axes");

  return (
    <Card className="py-2 sm:py-3">
      <ul className="divide-y divide-line">
        {axes.map((axis) => (
          <li key={axis} className="grid gap-0.5 py-3">
            <span className="font-medium text-star">{t(`${axis}.name`)}</span>
            <span className="text-sm">{t(`${axis}.text`)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
