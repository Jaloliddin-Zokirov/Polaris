import { useTranslations } from "next-intl";
import { FIELD_FAMILIES } from "@/engine/matching";
import { AXES } from "@/engine/types";
import { AboutSection } from "./AboutSection";
import { fieldCounts } from "./fieldCounts";

// The method in plain words. The six everyday names are the ones the result page uses.
export function HowItWorks() {
  const t = useTranslations("About");
  const axes = useTranslations("Result.axes");

  return (
    <AboutSection title={t("method.title")}>
      <p>{t("method.story")}</p>
      <p>{t("method.counters")}</p>
      <p>{t("method.types")}</p>
      <dl className="grid gap-4 rounded-lg border border-line bg-surface p-5">
        {AXES.map((axis) => (
          <div key={axis}>
            <dt className="font-medium text-star">
              {axes(`${axis}.name`)}{" "}
              <span className="font-regular text-star-muted">· {t(`types.${axis}`)}</span>
            </dt>
            <dd className="text-sm">{axes(`${axis}.text`)}</dd>
          </div>
        ))}
      </dl>
      <p>{t("method.matching", fieldCounts(FIELD_FAMILIES))}</p>
    </AboutSection>
  );
}
