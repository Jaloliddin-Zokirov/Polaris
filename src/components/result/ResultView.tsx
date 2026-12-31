import { useTranslations } from "next-intl";
import { useListFormat } from "@/i18n/useListFormat";
import { FIELD_FAMILIES } from "@/engine/matching";
import { AXES, type Axis } from "@/engine/types";
import type { WorldStory } from "@/worlds/types";
import { BrightStar } from "./BrightStar";
import { FieldCard } from "./FieldCard";
import { FurtherFields } from "./FurtherFields";
import { HonestyNote } from "./HonestyNote";
import type { FieldNames } from "./logic/loadFieldNames";
import { findMoments } from "./logic/moments";
import type { JourneyResult } from "./logic/readResult";
import { NextSteps } from "./NextSteps";
import { ResultSection } from "./ResultSection";
import { ShareActions } from "./ShareActions";
import { StarList } from "./StarList";
import { StarMap } from "./StarMap";
import { ViewerBanner } from "./ViewerBanner";

type ResultViewProps = {
  result: JourneyResult;
  // The texts of the world that was played.
  story: WorldStory;
  fieldNames: FieldNames;
};

// The whole result, top to bottom. It is rendered on the server from the code alone; only the
// parts that depend on who is looking (ViewerBanner, ShareActions, NextSteps) run in the browser.
export function ResultView({ result, story, fieldNames }: ResultViewProps) {
  const t = useTranslations("Result");
  const formatList = useListFormat();
  const { world, totals, brightest, isFlat } = result;

  const starNames = Object.fromEntries(
    AXES.map((axis) => [axis, t(`axes.${axis}.name`)]),
  ) as Record<Axis, string>;
  const mapLabel = isFlat
    ? t("sky.mapLabelEven")
    : t("sky.mapLabel", { stars: formatList(brightest.map((axis) => starNames[axis])) });

  return (
    <div className="grid gap-12">
      <header className="grid gap-4">
        <ViewerBanner defaultFlagName={story.miniGames?.emblem?.defaultName ?? story.title} />
        <p className="text-xs tracking-label text-accent uppercase">{story.title}</p>
        <h1 tabIndex={-1} className="rounded-sm text-3xl">
          {t("title")}
        </h1>
        <p className="text-lg">{t("intro")}</p>
      </header>

      <ResultSection title={t("sky.title")} text={t("sky.text")}>
        <StarMap totals={totals} brightest={brightest} names={starNames} label={mapLabel} />
      </ResultSection>

      {isFlat ? (
        <ResultSection title={t("even.title")} text={t("even.text")}>
          <StarList axes={AXES} />
        </ResultSection>
      ) : (
        <>
          <ResultSection title={t("brightest.title")} text={t("brightest.text")}>
            <ul className="grid gap-4">
              {brightest.map((axis) => (
                <BrightStar
                  key={axis}
                  axis={axis}
                  moments={findMoments(world, result.answers, axis)}
                  story={story}
                />
              ))}
            </ul>
          </ResultSection>

          <ResultSection title={t("others.title")} text={t("others.text")}>
            <StarList axes={result.axes.filter((axis) => !brightest.includes(axis))} />
          </ResultSection>
        </>
      )}

      <ResultSection
        title={t("fields.title")}
        text={t("fields.text", { count: FIELD_FAMILIES.length })}
      >
        {isFlat && (
          <p className="text-star-muted">
            {t(result.nearestFields.length > 0 ? "fields.evenNote" : "fields.evenNone")}
          </p>
        )}
        <ol className="grid gap-4 empty:hidden">
          {result.nearestFields.map((field, index) => (
            <FieldCard
              key={field.familyId}
              rank={index + 1}
              field={field}
              names={fieldNames}
              showStrength={!isFlat}
            />
          ))}
        </ol>
      </ResultSection>

      {result.furthestFields.length > 0 && (
        <ResultSection title={t("further.title")} text={t("further.text")}>
          <FurtherFields fields={result.furthestFields} names={fieldNames} />
        </ResultSection>
      )}

      <HonestyNote />
      <ShareActions code={result.code} />
      <NextSteps worldId={world.id} />
    </div>
  );
}
